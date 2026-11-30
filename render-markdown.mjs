import fs from "node:fs";
import { renderCharts } from "./lib/render-charts.mjs";
import path from "node:path";
import { rocTokenRanges } from "./vendor/roc-syntax/tokenizer.mjs";

const [inputPath, outputPath] = process.argv.slice(2);

if (!inputPath || !outputPath) {
    console.error("Usage: render-markdown.mjs <markdown-file> <output-html>");
    process.exit(64);
}

// Local HTML fragments keep large, reusable charts out of the prose.
const markdown = fs.readFileSync(inputPath, "utf8").replace(
    /^<!-- include: (.+?)(?: \| title: (.+))? -->$/gm,
    (_, filename, title) => {
        const fragment = fs.readFileSync(path.resolve(path.dirname(inputPath), filename), "utf8");
        return title ? fragment.replace(/(<figcaption><h[1-6]>)[\s\S]*?(<\/h[1-6]><\/figcaption>)/, (_, start, end) => start + escapeHtml(title) + end) : fragment;
    },
);
const title = cleanTitle(markdown.match(/^#\s+(.+)$/m)?.[1] ?? "rtfeldman.com");
// Styles belong in the document head, even when a reusable fragment declares them.
const styles = new Set();
const renderedCharts = path.basename(inputPath, ".md") === "roc-0.1.0"
    ? renderCharts(markdown)
    : { html: markdown, css: "" };
const body = addHeadingLinks(renderMarkdown(renderedCharts.html))
    .replace(/<div>\s*(<link\b[^>]+rel="stylesheet"[^>]*>)\s*<\/div>/g, "$1")
    .replace(/<link\b[^>]+rel="stylesheet"[^>]*>/g, link => { styles.add(link); return ""; });


// Page-specific assets belong here, not in the Markdown or content fragments.
const pageStylesheets = {
    "roc-0.1.0": [
        "assets/runtime/charts.css?v=13",
        "assets/runtime/compression.css",
        "assets/feedback/charts.css?v=14",
        "assets/runtime/common.css",
    ],
};
for (const href of pageStylesheets[path.basename(inputPath, ".md")] ?? []) {
    styles.add(`<link rel="stylesheet" href="${href}">`);
}


// Deferred scripts execute in dependency order after the document is parsed.
const pageScripts = {
    "roc-0.1.0": [
        "assets/runtime/tooltips.js?v=4",
        "assets/showcase/youtube-preview.js",
    ],
};
const scripts = (pageScripts[path.basename(inputPath, ".md")] ?? [])
    .map(src => `<script src="${src}" defer></script>`);

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="light dark" />
        <title>${title}</title>
        <link rel="stylesheet" href="site.css" />
        ${[...styles].join("\n        ")}
        ${scripts.join("\n        ")}
        ${renderedCharts.css ? `<style>${renderedCharts.css}</style>` : ""}
    </head>
    <body>
        <main>
${body.trimEnd()}
        </main>
    </body>
</html>
`);

console.log(`Rendered ${inputPath} -> ${outputPath}`);

function renderMarkdown(source) {
    const lines = source.replace(/\r\n?/g, "\n").split("\n");
    const html = [];

    for (let i = 0; i < lines.length;) {
        const line = lines[i];

        if (line.trim() === "") {
            i += 1;
            continue;
        }

        const raw = readRawHtmlBlock(lines, i);
        if (raw) {
            html.push(raw.html);
            i = raw.next;
            continue;
        }

        const fence = line.match(/^```([A-Za-z0-9_-]*)\s*$/);
        if (fence) {
            const code = [];
            i += 1;
            while (i < lines.length && !/^```\s*$/.test(lines[i])) {
                code.push(lines[i]);
                i += 1;
            }
            if (i === lines.length) {
                throw new Error(`Unclosed code fence in ${inputPath}`);
            }
            i += 1;
            const source = code.join("\n") + "\n";
            if (fence[1] === "roc") {
                styles.add('<link rel="stylesheet" href="assets/showcase/roc-code.css">');
                let highlighted = "", cursor = 0;
                for (const {type, start, end} of rocTokenRanges(source)) {
                    highlighted += escapeHtml(source.slice(cursor, start));
                    highlighted += `<span class="roc-${type}">${escapeHtml(source.slice(start, end))}</span>`;
                    cursor = end;
                }
                highlighted += escapeHtml(source.slice(cursor));
                html.push(`<pre class="roc-code"><code>${highlighted}</code></pre>`);
            } else {
                html.push(`<pre><code>${escapeHtml(source)}</code></pre>`);
            }
            continue;
        }

        const heading = line.match(/^(#{1,6})\s+(.+?)\s*$/);
        if (heading) {
            html.push(`<h${heading[1].length}>${renderInline(heading[2])}</h${heading[1].length}>`);
            i += 1;
            continue;
        }

        if (isTableStart(lines, i)) {
            const table = readTable(lines, i);
            html.push(renderTable(table.rows, table.alignments));
            i = table.next;
            continue;
        }

        if (/^>\s?/.test(line)) {
            const quote = [];
            while (i < lines.length && /^>\s?/.test(lines[i])) {
                quote.push(lines[i].replace(/^>\s?/, ""));
                i += 1;
            }
            html.push(`<blockquote>\n<p>${renderInline(quote.join(" "))}</p>\n</blockquote>`);
            continue;
        }

        if (listItem(line)) {
            const list = readList(lines, i);
            html.push(list.html);
            i = list.next;
            continue;
        }

        const paragraph = [];
        while (i < lines.length && lines[i].trim() !== "" && !startsBlock(lines, i)) {
            paragraph.push(lines[i].trim());
            i += 1;
        }
        html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
    }

    return html.join("\n");
}

function listItem(line) {
    const match = line?.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
    return match && { indent:match[1].length, tag:/\d/.test(match[2]) ? "ol" : "ul", text:match[3], start:parseInt(match[2], 10) };
}

function readList(lines, index) {
    const first = listItem(lines[index]);
    const items = [];
    let i = index;
    while (i < lines.length) {
        const item = listItem(lines[i]);
        if (!item || item.indent !== first.indent || item.tag !== first.tag) break;
        let content = renderInline(item.text);
        i += 1;
        while (listItem(lines[i])?.indent > first.indent) {
            const child = readList(lines, i);
            content += "\n" + child.html;
            i = child.next;
        }
        items.push(`<li>${content}</li>`);
    }
    const start = first.tag === "ol" && first.start !== 1 ? ` start="${first.start}"` : "";
    return {html:`<${first.tag}${start}>\n${items.join("\n")}\n</${first.tag}>`, next:i};
}

function startsBlock(lines, index) {
    const line = lines[index];
    return Boolean(
        readRawHtmlBlock(lines, index)
            || /^```/.test(line)
            || /^(#{1,6})\s+/.test(line)
            || isTableStart(lines, index)
            || /^>\s?/.test(line)
            || /^\s*[-*]\s+/.test(line)
            || /^\s*\d+\.\s+/.test(line),
    );
}

function readRawHtmlBlock(lines, index) {
    const line = lines[index];
    const trimmed = line.trim();
    const blockTag = trimmed.match(/^<(article|aside|blockquote|details|div|figure|header|p|summary|h[1-6]|pre|script|table|video)\b/i)?.[1]?.toLowerCase();

    if (/^<hr\b/i.test(trimmed)) {
        return { html: line, next: index + 1 };
    }

    if (!blockTag) {
        return null;
    }

    if (/^h[1-6]$/.test(blockTag) || blockTag === "summary") {
        return { html: line, next: index + 1 };
    }

    const endTag = new RegExp(`</${escapeRegExp(blockTag)}>`, "i");
    const startTag = new RegExp(`<${escapeRegExp(blockTag)}\\b`, "gi");
    let depth = 0;
    const block = [];

    for (let i = index; i < lines.length; i += 1) {
        const current = lines[i];
        depth += current.match(startTag)?.length ?? 0;
        if (endTag.test(current)) {
            depth -= current.match(new RegExp(`</${escapeRegExp(blockTag)}>`, "gi"))?.length ?? 0;
        }
        block.push(current);

        if (depth <= 0) {
            // Opt-in containers keep prose editable as Markdown inside a card.
            if (["div", "article", "details", "header"].includes(blockTag) && /\bmarkdown="1"/.test(line)) {
                const opening = line.replace(/\s+markdown="1"/, "");
                const content = renderMarkdown(block.slice(1, -1).join("\n"));
                return { html: `${opening}\n${content}\n</${blockTag}>`, next: i + 1 };
            }
            return { html: block.join("\n"), next: i + 1 };
        }
    }

    throw new Error(`Unclosed <${blockTag}> block in ${inputPath}`);
}

function isTableStart(lines, index) {
    return Boolean(lines[index + 1]
        && /^\s*\|/.test(lines[index])
        && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[index + 1]));
}

function readTable(lines, index) {
    const headers = splitTableRow(lines[index]);
    const alignments = splitTableRow(lines[index + 1]).map((cell) => {
        const trimmed = cell.trim();
        if (trimmed.startsWith(":") && trimmed.endsWith(":")) return "center";
        if (trimmed.endsWith(":")) return "right";
        return "left";
    });
    const rows = [headers];
    let i = index + 2;

    while (i < lines.length && /^\s*\|/.test(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
    }

    return { rows, alignments, next: i };
}

function splitTableRow(row) {
    const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "");
    const cells = [];
    let cell = "";
    let escaped = false;
    let code = false;

    for (const char of trimmed) {
        if (escaped) {
            cell += char;
            escaped = false;
        } else if (char === "\\") {
            cell += char;
            escaped = true;
        } else if (char === "`") {
            code = !code;
            cell += char;
        } else if (char === "|" && !code) {
            cells.push(cell.trim());
            cell = "";
        } else {
            cell += char;
        }
    }

    cells.push(cell.trim());
    return cells;
}

function renderTable(rows, alignments) {
    const align = (index) => alignments[index] ? ` style="text-align: ${alignments[index]}"` : "";
    const headers = rows[0].map((cell, index) => `<th${align(index)}>${renderInline(cell)}</th>`).join("\n");
    const bodyRows = rows.slice(1).map((row) => {
        const cells = row.map((cell, index) => `<td${align(index)}>${renderInline(cell)}</td>`).join("\n");
        return `<tr>\n${cells}\n</tr>`;
    }).join("\n");

    return `<table>
<thead>
<tr>
${headers}
</tr>
</thead>
<tbody>${bodyRows}</tbody></table>`;
}

function renderInline(input) {
    const placeholders = [];
    const hold = (html) => {
        const placeholder = `\u0000${placeholders.length}\u0000`;
        placeholders.push(html);
        return placeholder;
    };

    let text = renderLinks(input, hold);
    text = text.replace(/`([^`]+)`/g, (_, code) => hold(`<code>${escapeHtml(unescapeMarkdown(code))}</code>`));
    text = escapeHtml(unescapeMarkdown(text));
    text = text
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/(^|[\s([{])\*([^*\n]+)\*(?=$|[\s.,;:!?()[\]{}])/g, "$1<em>$2</em>")
        .replace(/(^|[\s([{])_([^_\n]+)_(?=$|[\s.,;:!?()[\]{}])/g, "$1<em>$2</em>");

    return text.replace(/\u0000(\d+)\u0000/g, (_, index) => placeholders[Number(index)]);
}

function renderLinks(text, hold) {
    let output = "";

    for (let i = 0; i < text.length;) {
        if (text[i] !== "[") {
            output += text[i];
            i += 1;
            continue;
        }

        const close = findMatchingBracket(text, i);
        if (close === -1 || text[close + 1] !== "(") {
            output += text[i];
            i += 1;
            continue;
        }

        const destination = readLinkDestination(text, close + 2);
        if (!destination) {
            output += text[i];
            i += 1;
            continue;
        }

        const label = text.slice(i + 1, close);
        const href = destination.href.replace(/^<|>$/g, "");
        output += hold(`<a href="${escapeAttribute(unescapeMarkdown(href))}">${renderInline(label)}</a>`);
        i = destination.next;
    }

    return output;
}

function findMatchingBracket(text, open) {
    let escaped = false;
    for (let i = open + 1; i < text.length; i += 1) {
        if (escaped) {
            escaped = false;
        } else if (text[i] === "\\") {
            escaped = true;
        } else if (text[i] === "]") {
            return i;
        }
    }
    return -1;
}

function readLinkDestination(text, start) {
    let escaped = false;
    let depth = 1;
    let href = "";

    for (let i = start; i < text.length; i += 1) {
        const char = text[i];
        if (escaped) {
            href += `\\${char}`;
            escaped = false;
        } else if (char === "\\") {
            escaped = true;
        } else if (char === "(") {
            depth += 1;
            href += char;
        } else if (char === ")") {
            depth -= 1;
            if (depth === 0) {
                return { href, next: i + 1 };
            }
            href += char;
        } else {
            href += char;
        }
    }

    return null;
}

function addHeadingLinks(body) {
    const headingIds = new Map([...body.matchAll(/\bid="([^"]+)"/g)].map(match => [match[1], 1]));

    return body.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_, level, headingHtml) => {
        if (level === "1") return `<h1>${headingHtml}</h1>`;
        const id = slugify(headingHtml, headingIds);
        if (/<a\b/i.test(headingHtml)) {
            return `<h${level} id="${id}">${headingHtml}</h${level}>`;
        }
        return `<h${level} id="${id}"><a class="heading-link" href="#${id}">${headingHtml}</a></h${level}>`;
    });
}

function slugify(headingHtml, headingIds) {
    const text = decodeHtml(headingHtml.replace(/<[^>]*>/g, ""));
    const base = text
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "heading";
    const count = headingIds.get(base) || 0;
    headingIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
}

function cleanTitle(value) {
    return escapeHtml(decodeHtml(value)
        .replace(/<[^>]*>/g, "")
    );
}

function unescapeMarkdown(value) {
    return value.replace(/\\([\\`*_[\](){}#+\-.!|>])/g, "$1");
}

function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function escapeAttribute(value) {
    return escapeHtml(value)
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function decodeHtml(value) {
    return value
        .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
        .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, "\"")
        .replace(/&#39;/g, "'");
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
