import fs from 'node:fs';

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const read = name => JSON.parse(fs.readFileSync(new URL('../assets/' + name, import.meta.url), 'utf8'));
const attrs = values => Object.entries(values).map(([name, value]) => ` ${name}="${escape(value)}"`).join('');
const element = (tag, attributes, content = '') => `<${tag}${attrs(attributes)}>${content}</${tag}>`;
const span = (cls, content, style) => element('span', {class:cls, ...(style ? {style} : {})}, content);
const point = (cls, style, heading, detail, method, content = '', extra = {}) => element('button', {
    type:'button', class:cls, style,
    'data-benchmark-heading':heading, 'data-benchmark-detail':detail, 'data-benchmark-method':method, ...extra,
}, content);
// Container units keep line geometry responsive without measuring the DOM.
const segment = (a, b, cls = '', color) => span('feedback-segment ' + cls, '',
    `left:${a.x*100}%;top:${(1-a.y)*100}%;--dx:${(b.x-a.x)*100}cqw;--dy:${(a.y-b.y)*100}cqh;${color ? '--feedback-color:'+color+';' : ''}`);
const time = v => v === 0 ? '0' : v < 1 ? Math.round(v*1000)+' ms' : Number(v.toFixed(2))+' s';

function feedback() {
    const data = read('feedback/data.json');
    const labels = {cold:'Cold', warm:'Warm', root:'Root changed', import:'Import changed'};
    const names = {check:'roc check', build:'roc build --opt=dev', test:'roc test'};
    return Object.entries(names).map(([command,name]) => {
        const points = data.points.filter(p => p.loc !== null && p.command === command);
        const max = Math.max(...points.map(p => p.seconds), .1);
        const scale = 10 ** Math.floor(Math.log10(max/6));
        const step = [1,2,2.5,5,10].find(n => n*scale >= max/6)*scale;
        const ymax = Math.ceil(max/step)*step, xmax = command === 'test' ? 60000 : 70000;
        let plot = '';
        for(let i=0;i<=Math.round(ymax/step);i++) plot += element('div', {class:'feedback-y-grid',style:`bottom:${i*step/ymax*100}%`},span('benchmark-tick',time(i*step)));
        for(let x=0;x<=xmax;x+=10000) plot += element('div', {class:'feedback-x-grid',style:`left:${x/xmax*100}%`},span('benchmark-tick',x ? x/1000+'k' : '0'));
        const xy = p => ({x:p.loc/xmax,y:p.seconds/ymax});
        for(const condition of Object.keys(labels)) {
            const ps = points.filter(p => p.condition === condition).sort((a,b)=>a.loc-b.loc);
            for(let i=1;i<ps.length;i++) plot += segment(xy(ps[i-1]),xy(ps[i]),condition);
        }
        for(const p of [...points].sort((a,b)=>b.seconds-a.seconds)) {
            const duration = p.seconds<1 ? Number((p.seconds*1000).toFixed(1))+' ms' : Number(p.seconds.toFixed(3))+' s';
            plot += point('feedback-point '+p.condition, `left:${p.loc/xmax*100}%;bottom:${p.seconds/ymax*100}%`,
                p.project+' · '+labels[p.condition].toLowerCase(), duration+' · '+p.loc.toLocaleString('en-US')+' lines',
                p.source==='original' ? '(median across five runs)' : '(median across three runs)',span('feedback-mark '+p.condition,''));
        }
        const title = `<figcaption><h3 id="feedback-${command}"><a class="heading-link" href="#feedback-${command}"><code>${name}</code> <span class="feedback-title-context">on real-world code bases</span></a></h3></figcaption>`;
        const legend = element('ul',{class:'benchmark-legend feedback-legend'}, Object.entries(labels).map(([key,label])=>element('li',{},span('feedback-mark '+key,'')+label)).join(''));
        return element('figure',{class:'benchmark-chart benchmark-surface feedback-chart'},title+legend+
            element('div',{class:'feedback-chart-box'},span('feedback-y-title benchmark-axis-title',`<code>${name}</code> wall time`)+
                element('div',{class:'feedback-plot',role:'group','aria-label':name+' wall time by lines of code'},plot))+
            element('p',{class:'feedback-x-title benchmark-axis-title'},'Lines of code including dependencies'));
    }).join('\n');
}

function roux(source) {
    const data = read('runtime/roux-throughput.json');
    const colors = {roux:'var(--roc-color)', 'fourneau-zig':'#d4ad24', go:'#00add8', axum:'#de6267'};
    const legend = Object.entries(colors).map(([name,color])=>element('li',{},span(name==='axum'?'redis-line':'redis-dot','',`--series-color:${color};${name==='axum'?'background:'+color:''}`)+`<code>${name}</code>`)).join('');
    let plot = '';
    for(let n=0;n<=175;n+=25) plot += element('div',{class:'redis-gridline'+(n===100?' redis-baseline':''),style:`bottom:${n/175*100}%`},span('benchmark-tick',n+'%'));
    const previous = {};
    data.workloads.forEach((workload,index) => {
        const x = (index+.5)/data.workloads.length;
        plot += span('redis-experiment-label benchmark-category',workload.id==='sse-tls'?'SSE (<a href="https://data-star.dev/">Datastar</a>)':escape(workload.label),`right:${(1-x)*100}%`);
        const reference = workload.results.find(r=>r.competitor==='axum').best_rps;
        for(const result of workload.results) {
            const name = result.competitor, percent = result.best_rps/reference*100;
            const p = {x,y:percent/175,index};
            if(name!=='axum' && previous[name]?.index===index-1) plot += segment(previous[name],p,'',colors[name]);
            previous[name]=p;
            plot += point('feedback-point'+(name==='axum'?' roux-reference-point':''),`left:${x*100}%;bottom:${p.y*100}%;--series-color:${colors[name]}`,
                name+' · '+workload.label,`${Math.round(result.best_rps).toLocaleString('en-US')} req/s (${Math.round(percent)}%${name==='axum'?'':' of axum'})`,
                '(best of three runs)',name==='axum'?'':span('redis-dot',''),{'data-series':name,'data-workload':workload.id,'data-rps':result.best_rps,'data-percent':percent});
        }
    });
    return source.replace('<ul class="benchmark-legend redis-chart-legend"></ul>',`<ul class="benchmark-legend redis-chart-legend">${legend}</ul>`)
        .replace(/(<div class="redis-chart-plot"[^>]*>)<\/div>/,`$1${plot}</div>`);
}

export function renderCharts(source) {
    source = source.replace('<div class="feedback-charts"></div>',()=>`<div class="feedback-charts">${feedback()}</div>`);
    source = source.replace(/<figure class="benchmark-chart roux-throughput-chart">[\s\S]*?<\/figure>/g,roux);
    let id = 0, css = '';
    // Emit real HTML readouts for every static and generated chart point.
    source = source.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/g,figure => {
        if(!/class="[^"]*benchmark-chart/.test(figure) || figure.includes('compression-chart')) return figure;
        let tips = '';
        figure = figure.replace(/<button\b([^>]*)>([\s\S]*?)<\/button>/g,(button, attributes, content, offset) => {
            const get = name => attributes.match(new RegExp('(?:^|\\s)'+name+'="([^"]*)"'))?.[1];
            let heading = get('data-benchmark-heading'), detail = get('data-benchmark-detail'), method = get('data-benchmark-method');
            if(!heading && get('title')) {
                const [name,value] = get('title').split(': ');
                const experiment = figure.slice(offset).match(/class="redis-experiment-label[^>]*><code>(.*?)<\/code>/)?.[1];
                if(!experiment) return button;
                heading = name+' on '+experiment; detail = value+' of redis-rs throughput';
            }
            if(!heading) return button;
            const key = 'benchmark-point-'+(++id), tip = key+'-details';
            attributes = attributes.replace(/\s(?:title|aria-label|aria-describedby|id)="[^"]*"/g,'');
            tips += `<div class="benchmark-tooltip" id="${tip}" role="tooltip"><span class="benchmark-tooltip-heading">${heading}</span><p>${detail}</p>${method?`<p class="benchmark-tooltip-method">${method}</p>`:''}</div>`;
            css += `.benchmark-chart:has(#${key}:hover) #${tip},.benchmark-chart:not(:has(button:hover)):has(#${key}:focus) #${tip},#${tip}:hover{display:block}\n`;
            return `<button${attributes} id="${key}" aria-label="${heading}" aria-describedby="${tip}">${content}</button>`;
        });
        return figure.replace('</figure>',tips+'</figure>');
    });
    return {html:source,css};
}
