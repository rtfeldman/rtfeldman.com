# After eight years, Roc v0.1.0

<p class="post-date"><time datetime="2026-11-30">November 30, 2026</time></p>

After eight years of development, the [Roc programming language](https://roc-lang.org) finally has its first numbered release: version 0.1.0!

There are too many contributors to thank for all their incredible work on the road to this milestone, but I at least want to mention (in alphabetical order) [Agus Zubiaga](https://github.com/agu-z), [Anthony Bullard](https://github.com/gamebox), [Anton-4](https://github.com/Anton-4), [Aurélien Geron](https://github.com/ageron), [Ayaz Hafiz](https://github.com/ayazhafiz/), [Brendan Hansknecht](https://github.com/bhansconnect), [Brian Carroll](https://github.com/brian-carroll), [Folkert de Vries](https://github.com/folkertdev), [Hannes](https://github.com/hasnep) [Jack Scully](https://github.com/GW-Jack), [Jared Ramirez](https://github.com/jaredramirez), [Jasper Woudenberg](https://github.com/jwoudenberg), [Jelle Teeuwissen](https://github.com/JTeeuwissen), [Josh Warner](https://github.com/joshuawarner32), [JRI98](https://github.com/JRI98), [Luke Boswell](https://github.com/lukewilliamboswell/), [MagicMan](https://github.com/InvisOn), [Niclas Åhdén](https://github.com/niclas-ahden), [notramo](https://github.com/notramo), [Sam Mohr](https://github.com/smores56), [Stephan](https://github.com/stephdin), and [Steve Howell](https://github.com/showell).

Thank you all so much!

## What is Roc?

Roc is a programming language with the tagline _fast, friendly, functional_.

It's designed to [build faster than Go](#fast-feedback-loops), output programs that [run nearly as fast as Rust](https://rtfeldman.com/fp-vs-c), with [user-friendly tooling](https://www.roc-lang.org/friendly) and a [friendly community](https://www.roc-lang.org/community), plus security and reliability guarantees you can't find in any mainstream language today. Roc hasn't achieved all of its goals yet (version 0.1 is not 1.0!) but as you'll see, 0.1.0 has a lot.

There's [more detail about language specifics below](#more-about-the-language), as well as a [showcase of projects](#community-showcase) community members have built. But first, some numbers!

## Fast Programs

One of Roc's goals is to approach the performance of speed-focused languages like Rust and C++, without quite matching it (since Roc does automatic memory management and is stricter about memory safety than Rust, both of which have runtime performance costs). How close can it get?

Here are some performance benchmarks across five community projects. Each includes a comparison to Rust or C, and all were built with the highest levels of optimization in their respective compilers.

### roc-deflate

In [How close can pure FP get to C?](fp-vs-c), I compared [Niclas Åhdén](https://roc.zulipchat.com/#narrow/dm/524503-Niclas-Ahden)'s [roc-deflate](https://github.com/niclas-ahden/roc-deflate) with C's libdeflate across 144 compression benchmarks. You can read more about these measurements in that article, but the short version is that roc-deflate had a median slowdown (compared to libdeflate) of 2.6% on an M1 MacBook Pro and 8.9% on a Ryzen 3900X. Here's the main chart from that article:

<!-- include: ../../assets/runtime/compression.html -->

### roc-redis

[Jared Ramirez](https://roc.zulipchat.com/#narrow/dm/341568-Jared-Ramirez) included benchmarks [in the README of his roc-redis package](https://github.com/jaredramirez/roc-redis/tree/cdaa573e0aef5da703bcbb298426e1df35b7bfb6#benchmarks). I plotted them here with Rust's [redis-rs](https://github.com/redis-rs/redis-rs) as the dashed red baseline, and the other libraries' numbers converted to percentages of redis-rs. (Higher is better.)

<!-- include: ../../assets/runtime/redis.html -->

### roc-regex

[Karl](https://roc.zulipchat.com/#narrow/dm/705503-Karl)'s [roc-regex](https://github.com/grayrest/roc-regex) uses a matching algorithm based on [RE#](https://github.com/ieviev/resharp-dotnet), which is different from how the popular [`regex` Rust crate](https://crates.io/crates/regex) works under the hood. Still, both packages get identical answers across all inputs in [this benchmark](https://github.com/grayrest/roc-regex/blob/53f50e13a6abd23ee0dd34cf335047e060f7862e/PERFORMANCE.md):

<!-- include: ../../assets/runtime/regex.html -->

### Roux serving RealWorld traffic

[Roux](#roux) is compared with fourneau-zig, Rust's axum, and Go in this [RealWorld (Conduit) benchmark](https://fourneau.y2kbugger.com/?class=premium-4&protocol=tls). It mixes article listings, article reads, comments, and favorites backed by SQLite, using HTTP/2 and TLS on a four-vCPU Intel server. The graph shows the slowest request type's p99 latency as the incoming request rate increases; lower is better.

<!-- include: ../../assets/runtime/roux.html -->

These are the best of three 20-second trials from the November 28, 2026 run, using HTTP/2 over TLS on a four-vCPU Intel Xeon Gold 6548N DigitalOcean server with 8 GB of memory. The [saved run data](assets/runtime/roux-source.json) records Roc 0.1.0-RC2. These results measure this template-rendering workload, not every kind of Web application.

### HTTP APIs with Roxum

[Roxum](#roxum) also publishes [comparisons with axum](https://github.com/KouYuume/roxum/blob/bc4b505/docs/performance.md). These exercise fixed-response HTTP endpoints, routing, and different connection counts. The JSON body is pre-encoded, so that case does not measure serialization.

<!-- include: ../../assets/runtime/roxum.html -->

Measured November 6, 2026, on AWS with each server limited to two physical Xeon Platinum 8488C cores and 4 GiB of memory. Values are medians of four 20-second HTTP/1.1 trials after warm-up. This report uses an October Roc nightly; the comparisons show the state of these projects at their respective measurement dates.

<script src="assets/runtime/tooltips.js?v=4" defer></script>

## Fast Feedback Loops

Our two goals are to keep development rebuilds under one second and, more generally, to compile faster than Go. Comparing build times across languages is difficult: equivalent programs can use different libraries, abstractions, and amounts of code. What we do have is a collection of real Roc projects that lets us see how close we are to the sub-second goal.

To get a sense of what real-world feedback loops in Roc look like, [I asked the community](https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/topic/community.20showcase.20in.200.2E1.2E0.20blog.20post/with/642730743) to post projects of theirs that I could share in this post. Some shared build times, others I measured on my own machine (most of the projects are free open-source, although some are commercial and proprietary), and here are the results:

<div class="feedback-panel">
<div class="feedback-charts"></div>
<noscript><p>Enable JavaScript to explore the graphs, or read the <a href="assets/feedback/data.json">downloadable measurements and sources</a>.</p></noscript>
</div>
<script src="assets/feedback/charts.js?v=17" defer></script>

I left one outlier out of these charts because it stretched their axes so much that the other results were hard to read: [Rocco's village example](https://github.com/Pixelsprout/rocco-engine/tree/88ac6c234b2577778dc93d87027da43afdc58255/examples/village). At 28,302 lines including dependencies, its cold-run medians on an Apple M5 were **1.052 seconds for `roc check`**, **3.474 seconds for `roc build --opt=dev`**, and **7.477 seconds for `roc test`**. It contains an extremely long list literal that revealed a pathological edge case in the compiler. This will be fixed in the next release after 0.1.1, at which point we can get revised measurements that should address the outlier.

What are these projects that people built with Roc? I'm so glad you asked! Let's take a walk through them.

## Friendly Compiler, Friendly Community

Roc is designed to have user-friendly syntax, APIs, and compiler error messages. Here's what Roc code looks like, adapted from a sparkline rendering function in Kite, a Roc GUI system whose author runs it on an e-ink tablet. (You can read more about Kite [in its community showcase entry](#kite-showcase) below.)

```roc
spark_cell = |ctx| {
	prices = ctx.row.timeline
	
	up = match (prices.first(), prices.last()) {
		(Ok(first), Ok(last)) => first < last
		(_, _) => True
	}
	
	color = if up { Colors.ok } else { Colors.bad }
	
	Sparkline.bars(prices, 100.0, 28.0, color)
		|> View.style(St.width(Grow).height(28))
}
```

Here's the error message you get if you change `True` to `1` in this example:

<figure class="compiler-output">
<figcaption><span class="compiler-error">✗ type mismatch</span><span class="compiler-rule" aria-hidden="true"></span><span><span class="compiler-path">main.roc</span>:11:13</span></figcaption>
<pre><code>This number is being used where a non-number type is needed.

(_, _) =&gt; 1
          <span class="compiler-error">^</span>

Other code expects this to have the type:

    Bool</code></pre>
</figure>

Roc is directly descended from [Elm](https://elm-lang.org/), whose compiler is legendary for [its friendly error messages](https://elm-lang.org/news/another-step-towards-elm-v1), and Roc's goal is to follow in its footsteps.

The Roc community is also full of friendly people who hang out in [Roc Zulip](https://roc.zulipchat.com). Come [say hi in the #introductions channel](https://roc.zulipchat.com/#narrow/stream/387892-1-Introductions/topic/introductions)!

## Community Showcase

When I asked for community projects to share in the 0.1.0 announcement post, [I got way too many responses to put here](https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/topic/community.20showcase.20in.200.2E1.2E0.20blog.20post/with/642730743), so I left some out and limited these to one project per author. Below each featured project, you can find links to other projects that community member has made.

Roc is designed for a variety of use cases, and these community creations demonstrate it: [a full-stack Web framework](#joy-web-framework), [native macOS and Windows app frameworks based on reactive signals](#roc-native-macos-roc-native-windows), [a 3D game engine](#rocco), [a reactive notebook](#roclet), [a native GUI platform running apps on an e-ink tablet](#kite), [a chat client](#roc-chat), [a Game Boy Advance emulator](#birbgba), [commercial screenwriting software](#bliss-writer), [an immediate-mode UI library](#terrocotta), [a Web framework for hypermedia apps](#roux), [a bindings generator for Godot and related game engines](#gdextension-roc), [a CLI for reproducible development environments and machines](#kai), [a Redis client](#roc-redis), [a neural-network library](#rocrograd), [a serialization format](#rvn), and [an HTTP API and backend server platform](#roxum).

<article class="showcase-card" aria-labelledby="joy-web-framework" markdown="1">

<header class="showcase-header" markdown="1">
### [Joy Web Framework](https://github.com/niclas-ahden/joy)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/niclas-ahden.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/524503-Niclas-Åhdén">Niclas Åhdén</a></figcaption>
</figure>
</div>
</header>

A framework for building full-stack web applications in Roc, with an Elm-style architecture and a WebAssembly frontend.

<div class="showcase-video">
<a class="youtube-preview" href="https://www.youtube.com/watch?v=0XlhqdcMnaw" data-video-id="0XlhqdcMnaw" aria-label="Play: Niclas Åhdén talking about the Joy Web Framework">
<img src="assets/showcase/joy-youtube.jpg" alt="Niclas Åhdén talking about the Joy Web Framework" loading="lazy">
<span class="youtube-play" aria-hidden="true"></span>
</a>
</div>

Niclas has also built a collection of packages for Roc, [listed below](#niclas-hd-n).

<details class="showcase-details">
<summary>More about Joy</summary>
<p>Applications follow a model/update/view structure: events become messages, update functions change the model, and views describe the HTML. Subscriptions connect the app to ongoing events. The browser-based guide includes runnable examples, from a counter to TodoMVC, so you can explore the programming model before installing anything. Joy is still evolving and its README advises expecting breaking changes.</p>
<p><a href="https://github.com/niclas-ahden/joy">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roc-native-macos-roc-native-windows" markdown="1">

<header class="showcase-header" markdown="1">
### [roc-native-macos](https://github.com/lukewilliamboswell/roc-native-macos), [roc-native-windows](https://github.com/lukewilliamboswell/roc-native-windows)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/luke-boswell.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/515757-Luke-Boswell">Luke Boswell</a></figcaption>
</figure>
</div>
</header>

Platforms for building native macOS and Windows applications in Roc, using reactive signals for state updates. The macOS platform uses AppKit controls with a Swift host; the Windows platform uses Win32 controls with a Rust host. Luke hasn't made a Linux version yet.

<div class="showcase-video">
<a class="youtube-preview" href="https://www.youtube.com/watch?v=vGdAUxwQwMo" data-video-id="vGdAUxwQwMo" aria-label="Play: Build native macOS apps using Roc — Luke Boswell">
<img src="assets/showcase/macos-youtube.jpg" alt="Build native macOS apps using Roc — Luke Boswell" loading="lazy">
<span class="youtube-play" aria-hidden="true"></span>
</a>
</div>

Luke has also built a collection of packages, platforms, and tools for Roc, [listed below](#luke-boswell).

<details class="showcase-details">
<summary>More about roc-native-macos and roc-native-windows</summary>
<p>The macOS starter project is a music player with a visualizer and timed lyrics; a simpler counter is also available. Examples cover stored to-do lists, searching 10,000 contacts, HTTP requests, dropped files, and cancellable background jobs. Development mode rebuilds when you save, and Command-R loads the changes into the app. Running the applications requires macOS 15 or later on an Intel or Apple silicon Mac.</p>
<p>The Windows platform targets x64 and ARM64. Its starter is a reading-list app, with examples for counters, to-do lists, files, HTTP requests, and background workers. Apps can be built and packaged on macOS, Linux, or Windows, then installed and run on Windows.</p>
<p>Read more in the <a href="https://github.com/lukewilliamboswell/roc-native-macos">macOS repository</a> and <a href="https://github.com/lukewilliamboswell/roc-native-windows">Windows repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="rocco" markdown="1">

<header class="showcase-header" markdown="1">
### [Rocco](https://github.com/Pixelsprout/rocco-engine)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/braeden-foster.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1004992-pixelsprout">Braeden Foster</a></figcaption>
</figure>
</div>
</header>

An experimental 3D game engine with game logic written in Roc and an Odin engine, targeting desktop and the web. You can also [try its interactive tour in your browser](https://pixelsprout.dev/projects/rocco/tour/01-window/).

<div class="showcase-media">
<figure>
<video controls playsinline preload="none" poster="assets/showcase/rocco-demo.jpg" aria-label="A Rocco game demo showing a ball moving through a 3D level">
<source src="assets/showcase/rocco-demo.mp4" type="video/mp4">
<a href="assets/showcase/rocco-demo.mp4">Download the Rocco demo video.</a>
</video>
<figcaption>Braeden's October demo of Rocco's rendering and gameplay. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/631774796">Shared on Zulip</a></figcaption>
</figure>
</div>

<details class="showcase-details">
<summary>More about Rocco</summary>
<p>Game code consists of a model and five functions that describe initialization, updates, loaded assets, and the scene to render. The engine supplies input and query results, while Roc returns scenes and commands as values. Releases include a prebuilt engine, so game authors only need Roc installed. The same source targets macOS, Linux, Windows, and browsers. It is still experimental, with missing features and an API that may change.</p>
<p><a href="https://github.com/Pixelsprout/rocco-engine">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roclet" markdown="1">

<header class="showcase-header" markdown="1">
### [Roclet](https://github.com/ageron/roclet)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/aurelien-geron.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/734214-Aurélien-Geron">Aurélien Geron</a></figcaption>
</figure>
</div>
</header>

Reactive Roc notebooks that run in a browser, including offline, with support for a local server and exported notebooks.

<div class="showcase-media">
<figure>
<video controls playsinline preload="none" poster="assets/showcase/roclet-introduction.jpg" aria-label="Aurélien Geron introduces Roclet notebooks">
<source src="assets/showcase/roclet-introduction.mp4" type="video/mp4">
<a href="assets/showcase/roclet-introduction.mp4">Download the Roclet introduction.</a>
</video>
<figcaption>Aurélien's introduction to Roclet. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/636792191">Shared on Zulip</a>.</figcaption>
</figure>
</div>

Aurélien has also built learning resources and a notebook display package, [listed below](#aur-lien-geron).

<details class="showcase-details">
<summary>More about Roclet</summary>
<p>Cells update according to their dependencies rather than their order on the page. Notebooks can combine Roc code with Markdown, equations, tables, images, and interactive charts. You can attach local data files, save notebooks as Roc or Markdown, export runnable scripts, or share a self-contained HTML report. The browser version requires no installation, and an optional local server supports working with local projects.</p>
<p><a href="https://github.com/ageron/roclet">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="rocrograd" markdown="1">

<header class="showcase-header" markdown="1">
### [Rocrograd](https://github.com/asteroidb612/rocrograd)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/drew-lazzeri.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/topic/community.20showcase.20in.200.2E1.2E0.20blog.20post/near/644415739">Drew Lazzeri</a></figcaption>
</figure>
</div>
</header>

A small neural-network library for exploring machine learning, inspired by micrograd and tinygrad. [Try it in your browser](https://asteroidb612.github.io/rocrograd/), powered by Aurélien Geron's [Roclet](#roclet).

<div class="showcase-media">
<figure>
<a href="https://asteroidb612.github.io/rocrograd/"><img src="assets/showcase/rocrograd-notebook.png" alt="Rocrograd running in Roclet, with Roc code above a neuron's computation graph showing values and gradients after backpropagation." width="1798" height="1250" loading="lazy"></a>
<figcaption>A neuron's computation graph after backpropagation. <a href="https://asteroidb612.github.io/rocrograd/">Explore it in Rocrograd</a>.</figcaption>
</figure>
</div>

<details class="showcase-details">
<summary>More about Rocrograd</summary>
<p>The neural-network implementation and its domain-specific language together fit in fewer than 200 lines of Roc. The DSL uses <code>from_quote</code> to turn a quoted network description into a value, making it possible to write equations directly and then explore automatic differentiation and backpropagation.</p>
<p>Drew is using the project to learn machine-learning fundamentals first, with performance improvements planned afterward. The browser notebook includes examples both with the DSL and in plain Roc, so you can compare the approaches and experiment with them.</p>
<p><a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/topic/community.20showcase.20in.200.2E1.2E0.20blog.20post/near/644415739">Read Drew's introduction on Zulip</a>.</p>
</details>

</article>

<article id="kite-showcase" class="showcase-card" aria-labelledby="kite" markdown="1">

<header class="showcase-header" markdown="1">
### [Kite](https://github.com/grayrest/kite)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/karl.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/705503-Karl">Karl</a></figcaption>
</figure>
</div>
</header>

A native GUI platform with an Elm-style programming model, Tailwind-like styling, animation, and rich text. Karl also runs it on an Android e-ink tablet, where he has built apps including a PDF reader and a shorthand practice tool.

<div class="showcase-media">
<figure>
<img src="assets/showcase/kite-eink.jpg" alt="A shorthand practice application running on Karl's e-ink tablet." loading="lazy">
<figcaption>Kite running on an e-ink tablet. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/641639113">Shared on Zulip</a></figcaption>
</figure>
</div>

Karl has also built supporting packages and platform tools, [listed below](#karl).

<details class="showcase-details">
<summary>More about Kite</summary>
<p>Although its programming model and styling are familiar to web developers, Kite does not use a browser DOM or CSS. A Rust backend draws the view tree directly with hardware acceleration. The repository includes a widget gallery, finance and HR data grids, a map demo with a black-and-white mode, and an animation demo. Karl describes it as a prerelease project used for his own applications, with documentation and versioning still developing.</p>
<p><a href="https://github.com/grayrest/kite">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roc-chat" markdown="1">

<header class="showcase-header" markdown="1">
### [roc-chat](https://github.com/showell/roc-chat)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/steve-howell.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1009034-Steve-Howell">Steve Howell</a></figcaption>
</figure>
</div>
</header>

A privately deployed chat application with topics, direct messages, Markdown, and live updates, using Roc for its application logic and a Zig platform underneath.

<div class="showcase-media">
<figure>
<img src="assets/showcase/roc-chat.png" alt="The roc-chat interface with channels, conversations, and a Roc code block." loading="lazy">
<figcaption>A screenshot of roc-chat shared by Steve. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/642658814">Shared on Zulip</a></figcaption>
</figure>
</div>

Steve has also built games, learning materials, and packages, [listed below](#steve-howell).

<details class="showcase-details">
<summary>More about roc-chat</summary>
<p>Alongside channels and direct messages, the app supports search, reactions, quote replies, image uploads, presence, and keyboard shortcuts. Users, transcripts, reactions, and uploads live as ordinary files rather than in a database server. Roc owns routing, permissions, page rendering, and storage rules; the Zig host supplies HTTP, files, cryptography, and other effects. Server-sent events deliver new messages without reloading the page.</p>
<p><a href="https://github.com/showell/roc-chat">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="birbgba" markdown="1">

<header class="showcase-header" markdown="1">
### [birbGBA](https://github.com/zhenweigc/birbGBA)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/zhen.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1223908-zhen">zhen</a></figcaption>
</figure>
</div>
</header>

A work-in-progress Game Boy Advance emulator written in Roc, using roc-ray for graphics; it runs some games at full speed but does not yet have sound.

<div class="showcase-media">
<figure>
<a href="assets/showcase/birbgba-1.png"><img src="assets/showcase/birbgba-1.png" alt="birbGBA displaying a game cutscene with an airship, alongside its terminal output." loading="lazy"></a>
<figcaption>birbGBA running a Game Boy Advance game. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/641383262">Shared on Zulip</a>.</figcaption>
</figure>
</div>

<div class="showcase-media">
<figure>
<a href="assets/showcase/birbgba-2.png"><img src="assets/showcase/birbgba-2.png" alt="birbGBA displaying a character and dialogue in a Game Boy Advance game." loading="lazy"></a>
<figcaption>birbGBA running a Game Boy Advance game. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/641383262">Shared on Zulip</a>.</figcaption>
</figure>
</div>

<details class="showcase-details">
<summary>More about birbGBA</summary>
<p>The emulator can boot several Game Boy Advance BIOS implementations and has passed ArmWrestler and most gba-tests test ROMs. It offers both arrow-key and WASD control layouts, with shortcuts to switch layouts and pause or resume. Sound, FLASH save support, and further performance improvements are listed as upcoming work; compatibility and speed still vary by game.</p>
<p><a href="https://github.com/zhenweigc/birbGBA">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="bliss-writer" markdown="1">

<header class="showcase-header" markdown="1">
### [Bliss Writer](https://blisswriter.app/)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/ofekd.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1206227-ofekd">ofekd</a></figcaption>
</figure>
</div>
</header>

Commercial screenwriting software with a terminal interface, using Roc for screenplay layout, pagination, and the application core, and Rust for terminal I/O and collaborative document state.

<div class="showcase-media">
<figure>
<img src="assets/showcase/bliss-writer.png" alt="Bliss Writer's website preview showing a screenplay with syntax highlighting and a theme selector." width="940" height="888" loading="lazy">
<figcaption>Screenplay editor preview from the <a href="https://blisswriter.app/">Bliss Writer website</a>.</figcaption>
</figure>
</div>

<details class="showcase-details">
<summary>More about Bliss Writer</summary>
<p>Writers can branch a screenplay to explore alternative scenes while keeping the original. A command palette supports keyboard-driven editing, and themes and syntax highlighting help distinguish screenplay elements. Shared folders through services such as Dropbox, Google Drive, or OneDrive support working across devices and with other authors. Publishing drafts manages scene numbering, including changes made after an earlier draft was published.</p>
<p><a href="https://blisswriter.app/">Read more on the Bliss Writer website</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="terrocotta" markdown="1">

<header class="showcase-header" markdown="1">
### [Terrocotta](https://github.com/obust/terrocotta)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/romain-lepert.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/680911-Romain-Lepert">Romain Lepert</a></figcaption>
</figure>
</div>
</header>

An immediate-mode UI library for native Roc applications and games, with a Clay-inspired layout engine, an MVU architecture, and rendering through roc-ray.

<div class="showcase-media">
<figure>
<video controls playsinline preload="none" poster="assets/showcase/terrocotta-tutorial.jpg" aria-label="Terrocotta interactive tutorial demo">
<source src="assets/showcase/terrocotta-tutorial.mp4" type="video/mp4">
<a href="assets/showcase/terrocotta-tutorial.mp4">Download the Terrocotta demo.</a>
</video>
<figcaption>Terrocotta's interactive tutorial. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/631432191">Shared on Zulip</a>.</figcaption>
</figure>
</div>

<details class="showcase-details">
<summary>More about Terrocotta</summary>
<p>Interfaces are built from four core elements: boxes, text, images, and custom canvases. Its Roc port of Clay handles layout, including flexbox-like arrangements and floating elements, while roc-ray handles rendering. Examples include a widget gallery, an interactive layout tutorial, an IDE-like editor, a CAD-style inverse-kinematics workbench, and a platformer. Theming and widgets are proof-of-concept implementations, and the API is still evolving.</p>
<p><a href="https://github.com/obust/terrocotta">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roux" markdown="1">

<header class="showcase-header" markdown="1">
### [Roux](https://github.com/Eldhus/roux)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/zak-kohler.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1190255-Zak-Kohler">Zak Kohler</a></figcaption>
</figure>
</div>
</header>

A web platform with typed HTML templates, compile-time-checked SQLite queries, server-sent events, automatic HTTPS, and live reload. Apps build into a single static executable, with the Zig web server fourneau underneath. In the template-rendering benchmark below, Roux handles more requests per second than axum, a popular Rust Web framework, and the Go implementation.

<div class="showcase-media">
<figure>
<a class="roux-benchmark-crop" href="https://fourneau.y2kbugger.com/?class=premium-4&amp;protocol=tls"><img src="assets/showcase/roux-benchmarks.png" alt="Template-rendering benchmark over HTTP/2 and TLS: fourneau-zig 64,507, Roux 48,396, axum 38,625, and Go 1,820 requests per second." loading="lazy"></a>
<figcaption>Template-rendering performance over HTTP/2 and TLS. <a href="https://fourneau.y2kbugger.com/?class=premium-4&amp;protocol=tls">Explore the benchmark results</a>.</figcaption>
</figure>
</div>

<div class="showcase-media">
<figure>
<img src="assets/showcase/roux-live-reload.png" alt="Roux's live reload demo showing a template rebuild time." loading="lazy">
<figcaption>The live reload demo from Zak's announcement. <a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/632136374">Shared on Zulip</a></figcaption>
</figure>
</div>

You can [try the tutorial](https://github.com/Eldhus/roux-tutor), itself a Roux app, and [explore the benchmarks](https://fourneau.y2kbugger.com/?class=premium-4&protocol=tls) comparing Roux with Go, Rust's axum, and other servers.

<details class="showcase-details">
<summary>More about Roux</summary>
<p>HTML templates use Mustache-style tags, with their data contracts checked against Roc types during the build. SQL files define the schema and queries; the build turns queries into typed Roc functions. On startup, schema changes and migration steps run in a transaction before the app serves requests. During development, template edits can reach the browser without restarting the app. The roux-tutor project is both a starting point and a runnable tutorial.</p>
<p><a href="https://github.com/Eldhus/roux">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="gdextension-roc" markdown="1">

<header class="showcase-header" markdown="1">
### [gdextension-roc](https://github.com/scottc/gdextension-roc)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/scott-campbell.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/683808-Scott-Campbell">Scott Campbell</a></figcaption>
</figure>
</div>
</header>

A generator of Roc bindings and platforms for Godot, Redot, and other engines using GDExtension, so game logic can be written in Roc.

<div class="showcase-media">
<figure>
<img src="assets/showcase/gdextension-roc.png" alt="GDExtension-Roc demo screenshot from the project repository." loading="lazy">
<figcaption>The <a href="https://github.com/scottc/gdextension-roc#demo">GDExtension-Roc demo</a>.</figcaption>
</figure>
</div>

Scott has also built other platforms and developer tools, [listed below](#scott-campbell).

<details class="showcase-details">
<summary>More about gdextension-roc</summary>
<p>The generator reads Godot&#x27;s extension API and produces Roc bindings plus a Zig host layer. Game code can use engine math types and basic lifecycle callbacks while the engine manages scenes and rendering. The repository includes browser demos for Godot, Redot, and Blazium, and points game developers to SurvivePG as its flagship example. Bindings remain incomplete: complex values, properties, and signals do not yet have a full Roc-facing API.</p>
<p><a href="https://github.com/scottc/gdextension-roc">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="kai" markdown="1">

<header class="showcase-header" markdown="1">
### [Kai](https://github.com/thebrandonlucas/kai)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/brandon-lucas.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1101104-blu">Brandon Lucas</a></figcaption>
</figure>
</div>
</header>

A CLI for reproducible development environments and machines, built as a friendly frontend to Nix with plugin support.

<div class="showcase-media">
<figure>
<img src="assets/showcase/kai-banner.jpg" alt="Kai project banner." loading="lazy">
</figure>
</div>

blu has also built Ancient Greek learning tools, [listed below](#blu).

<details class="showcase-details">
<summary>More about Kai</summary>
<p>Kai keeps environment configuration in a Roc-based Kaifile and uses Nix underneath to make setups repeatable and shareable. Its intended uses include development environments, desktop configurations, virtual machines, and self-hosted services. A plugin system extends the CLI; the Guix plugin can already enter Guix shells. The project runs on Linux and Apple silicon macOS and is still under rapid development.</p>
<p><a href="https://github.com/thebrandonlucas/kai">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roc-redis" markdown="1">

<header class="showcase-header" markdown="1">
### [roc-redis](https://github.com/jaredramirez/roc-redis)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/jared-ramirez.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/341568-Jared-Ramirez">Jared Ramirez</a></figcaption>
</figure>
</div>
</header>

A binary-safe Redis client that can be used from different Roc platforms. Jared isn't aware of anyone using it in the wild yet.

Throughput compared with Redis clients in Rust, Go, C, and Python (higher is better).

<!-- include: ../../assets/runtime/redis.html -->

<details class="showcase-details">
<summary>More about roc-redis</summary>
<p>Measured on November 22, 2026, on one Intel i9-10900KF Linux machine, using Roc 0.1.0 with the speed backend. Results will vary by machine.</p>
<p>The package separates pure command construction and RESP2 decoding from transport: the application supplies byte-reading and byte-writing effects. It includes typed APIs for 405 commands across 18 families, custom reply decoders, and ordered pipelines. Applications own connections, TLS, deadlines, and pooling. The benchmark chart uses the speed backend; the README reports substantially lower pipelined throughput with the dev backend.</p>
<p><a href="https://github.com/jaredramirez/roc-redis">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roxum" markdown="1">

<header class="showcase-header" markdown="1">
### [Roxum](https://github.com/KouYuume/roxum)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/kaza.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/640524587">kaza</a></figcaption>
</figure>
</div>
</header>

A web server platform with typed handlers, tags, and staged middleware.

<!-- include: ../../assets/runtime/roxum.html -->

This fixed-response HTTP comparison uses the November 6, 2026 measurements. See [the benchmark conditions above](#http-apis-with-roxum).

<details class="showcase-details">
<summary>More about Roxum</summary>
<p>Roxum focuses on independently deployable HTTP APIs and backend services. Typed extractors and automatic JSON encoding reduce request-handling boilerplate, while pure domain functions keep business logic testable. Middleware can run at different request stages, and routes can carry application-defined tags. Integrations cover PostgreSQL, outbound HTTP, CORS, cookies, rate limits, and tracing; the project remains under development.</p>
<p><a href="https://github.com/KouYuume/roxum">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="rvn" markdown="1">

<header class="showcase-header" markdown="1">
### [RVN](https://git.sr.ht/~jwoudenberg/roc/tree/main/item/rvn/README.md)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/jasper-woudenberg.jpg" alt="" width="32" height="32" loading="lazy">
<figcaption><a href="https://sr.ht/~jwoudenberg">Jasper Woudenberg</a></figcaption>
</figure>
</div>
</header>

Pronounced "raven," short for Roc Value Notation. As [the README](https://git.sr.ht/~jwoudenberg/roc/tree/main/item/rvn/README.md) says:

> Raven is to Roc as JSON is to JavaScript. Any Roc value that does not contain functions is valid Raven.

```roc
{
	language: "Roc",
	tags: [Fast, Friendly, Functional],
	color: 0x7c38f5, # Hex numbers and comments, too!
}
```

Jasper also created [Gregorian](https://git.sr.ht/~jwoudenberg/roc/tree/main/item/gregorian/README.md), "a small and safe date/time package."

</article>

<script src="assets/showcase/youtube-preview.js" defer></script>

### Other Packages

You can find many more Roc projects at [roc-awesome](https://github.com/lukewilliamboswell/roc-awesome), as well as more packages from the community members featured here in the expandable list below.

<details class="showcase-details" id="other-packages-list" markdown="1">
<summary>More community packages</summary>

#### Niclas Åhdén

- [**joy-html**](https://github.com/niclas-ahden/joy-html) provides HTML building blocks for Joy applications.
- [**roc-pg**](https://github.com/niclas-ahden/roc-pg) is a PostgreSQL client with compile-time checking of SQL queries.
- [**roc-deflate**](https://github.com/niclas-ahden/roc-deflate) implements DEFLATE compression in pure Roc.
- [**roc-xlsx**](https://github.com/niclas-ahden/roc-xlsx) generates Excel spreadsheets.
- [**roc-zip**](https://github.com/niclas-ahden/roc-zip) creates and extracts ZIP archives.
- [**roc-playwright**](https://github.com/niclas-ahden/roc-playwright) lets Roc programs automate browsers using Playwright.
- [**roc-spec**](https://github.com/niclas-ahden/roc-spec) runs tests in parallel with isolated test environments.
- [**roc-vcr**](https://github.com/niclas-ahden/roc-vcr) records and replays HTTP interactions for tests.
- [**roc-openapi**](https://github.com/niclas-ahden/roc-openapi) validates HTTP request bodies against OpenAPI specifications.
- [**roc-sendgrid**](https://github.com/niclas-ahden/roc-sendgrid) sends email through SendGrid.
- [**roc-url**](https://github.com/niclas-ahden/roc-url) parses and constructs URLs.
- [**roc-database-url**](https://github.com/niclas-ahden/roc-database-url) parses database connection URLs.
- [**roc-base64**](https://github.com/niclas-ahden/roc-base64) encodes and decodes Base64.
- [**roc-crc32**](https://github.com/niclas-ahden/roc-crc32) calculates CRC32 checksums.
- [**roc-hmac**](https://github.com/niclas-ahden/roc-hmac) implements HMAC authentication codes in pure Roc.
- [**roc-md5**](https://github.com/niclas-ahden/roc-md5) implements MD5 hashing in pure Roc.
- [**roc-scram**](https://github.com/niclas-ahden/roc-scram) implements SCRAM authentication in pure Roc.
- [**roc-prng**](https://github.com/niclas-ahden/roc-prng) provides pseudorandom number generation.
- [**roc-xml**](https://github.com/niclas-ahden/roc-xml) generates XML.
- [**roc-human-readable-file-size**](https://github.com/niclas-ahden/roc-human-readable-file-size) formats file sizes for people to read.
- [**roc-maybe**](https://github.com/niclas-ahden/roc-maybe) provides a type for optional values.
- [**roc-non-zero**](https://github.com/niclas-ahden/roc-non-zero) provides a number type that excludes zero.

#### Luke Boswell

- [**roc-ray**](https://lukewilliamboswell.github.io/roc-ray/) is a platform for games and graphics built on raylib, with support for tasks, networking, files, and databases.
- [**roc-gui**](https://github.com/lukewilliamboswell/roc-gui) is an experimental platform for native GUI applications using GPUI.
- [**roc-signals**](https://github.com/lukewilliamboswell/roc-signals) is a signals-based framework for web user interfaces.
- [**plume**](https://github.com/lukewilliamboswell/plume) provides a typed Roc API for interactive Plotly.js charts.
- [**roc-docx**](https://github.com/lukewilliamboswell/roc-docx) reads and writes Word documents compatible with Word, LibreOffice, and Google Docs.
- [**roc-font**](https://github.com/lukewilliamboswell/roc-font) reads OpenType and TrueType fonts and shapes text into positioned glyphs.
- [**roc-graph-layout**](https://github.com/lukewilliamboswell/roc-graph-layout) provides graph layout algorithms and parses and renders Mermaid diagrams.
- [**roc-parser**](https://github.com/lukewilliamboswell/roc-parser) combines parser combinators with ready-made parsers for formats including JSON, YAML, XML, Markdown, AsciiDoc, HTTP, and Roc source.
- [**roc-pdf**](https://github.com/lukewilliamboswell/roc-pdf) generates PDF 2.0 and PDF/A-4 documents in Roc.
- [**roc-time**](https://github.com/lukewilliamboswell/roc-time) handles dates, times, and durations.
- [**weaver**](https://github.com/lukewilliamboswell/weaver) parses command-line arguments with an API inspired by Rust's clap.
- [**basic-ssg**](https://lukewilliamboswell.github.io/basic-ssg/) generates static sites from Markdown and AsciiDoc.
- [**roc-fuzz**](https://github.com/lukewilliamboswell/roc-fuzz) provides fuzzing and property-based testing using libFuzzer, along with tools for observing performance.
- [**Zig platform template**](https://github.com/lukewilliamboswell/roc-platform-template-zig) is a starting point for hosting Roc applications in Zig.
- [**Rust platform template**](https://github.com/lukewilliamboswell/roc-platform-template-rust) is a starting point for hosting Roc applications in Rust.
- [**Go platform template**](https://github.com/lukewilliamboswell/roc-platform-template-go) is a starting point for hosting Roc applications in Go.
- [**embed-roc-in-dotnet**](https://github.com/lukewilliamboswell/embed-roc-in-dotnet) demonstrates embedding Roc in a .NET application.
- [**roc-blueprint**](https://github.com/lukewilliamboswell/roc-blueprint) describes development environments, builds, tasks, and workflows in Roc, with Nix integration.
- [**roc-automation**](https://lukewilliamboswell.github.io/roc-automation/) supplies shared automation and a manual for maintaining Roc packages and platforms.
- [**roc-awesome**](https://github.com/lukewilliamboswell/roc-awesome) collects maintained Roc packages, platforms, tools, and applications from across the community.

#### Karl

- [**Trantor**](https://github.com/grayrest/trantor) assembles Roc platforms from reusable Rust components.
- [**roc-regex**](https://github.com/grayrest/roc-regex) is a regular expression engine written in Roc.
- [**roc-markdown**](https://github.com/grayrest/roc-markdown) is Karl's CommonMark and GitHub Flavored Markdown parser, a separate project from Steve's library of the same name.

#### Steve Howell

- [**Safari Ride**](https://roc.lynrummy.com/safari/) is an animated motorcycle ride through a landscape of trees, towers, and animals, running in the browser using Roc and WebAssembly.
- [**A little Roc book**](https://roc.lynrummy.com/tutorial/introduction.html) teaches Roc by walking through the code behind Safari Ride.
- [**roc-markdown**](https://github.com/showell/roc-markdown) is Steve's Markdown library, used in his book-building tools and chat application.
- [**BASIC interpreter**](https://roc.lynrummy.com/basic/basic.html) is a browser playground for running BASIC programs with an interpreter written in Roc.
- [**Fast Track**](https://roc.lynrummy.com/fasttrack/) is a browser implementation of the marble-racing board game, with card-driven moves and computer opponents.
- [**Welcome to Roc**](https://roc.lynrummy.com/welcome-to-roc/) is an animated welcome made for the Roc release.

#### blu

- [**Lyceum Study**](https://study.lyceum.quest/) is a spaced-repetition tool for learning Ancient Greek, being ported to Roc.
- [**Apo**](https://github.com/lyceum-quest/apo) uses language models to generate glosses and prose translations as part of the Lyceum Ancient Greek toolkit.

#### Aurélien Geron

- [**roclet-display**](https://github.com/ageron/roclet-display) adds rich notebook output such as tables, images, charts, and interactive controls.
- [**Exercism's Roc track**](https://exercism.org/tracks/roc) provides coding exercises, tests, and example solutions for learning and practicing Roc.

#### Jasper Woudenberg

- [**Gregorian**](https://git.sr.ht/~jwoudenberg/roc/tree/main/item/gregorian/README.md) provides tools for working with dates and times.

#### Scott Campbell

- [**goose-roc**](https://github.com/scottc/goose-roc) experiments with hosting Roc applications in Goose, including a console example and a work-in-progress mini-Doom port.
- [**roc-build**](https://github.com/scottc/roc-build) runs build tasks in parallel according to their dependency graph, using a Zig host.
- [**roc-platform-patcher**](https://github.com/scottc/roc-platform-patcher) injects middleware into already-distributed platforms, enabling instrumentation, effect interception, and testing even when a platform's source is unavailable.

</details>

## More about the language

Roc's philosophy is **Fast, Friendly, Functional**. Fast means both short feedback loops and efficient programs. Functional means building programs from functions and immutable values, with the type system tracking which functions can perform effects.

Friendly means paying attention to the experience of writing those programs: readable syntax, helpful error messages, inferred types, and tools that work together. Checking, testing, formatting, and building all come with the Roc CLI. You can start small without writing type annotations everywhere, and add them when they help communicate intent.

Here's a small taste of Roc: a function that uses pattern matching to greet someone, with examples checked by `roc test`.

```roc
greet = |name| {
	match name {
		"" => "Hello, stranger!"
		_ => "Hello, ${name}!"
	}
}

expect greet("Roc") == "Hello, Roc!"
expect greet("") == "Hello, stranger!"
```

### Common Features

These are some features Roc has that can be found in several other languages.

- Cross-compiling to static binaries out-the-box just like Go, including to Linux with no deps like Alpine Linux.
- [Sum types](https://www.roc-lang.org/docs/main/langref/tag-unions/) with [pattern matching](https://www.roc-lang.org/docs/main/langref/pattern-matching/) and [exhaustiveness checks](https://www.roc-lang.org/docs/main/langref/pattern-matching/#exhaustiveness).
  - You don't have to declare them up front; they can be [anonymous and structural](https://www.roc-lang.org/docs/main/langref/tag-unions/#structural-tag-unions). Same with [records](https://www.roc-lang.org/docs/main/langref/records/#structural-records).
- Simple, [sound](https://en.wikipedia.org/wiki/Type_safety#Definitions) type system.
    - No `null` or `any` (or equivalent of either).
    - Type annotations are optional. Roc's type inference is principal and decidable, meaning it always correctly infers the most flexible correct type.
- Comptime
- Testing, building, package management, formatting, all out-the-box.
- Test caching

### Uncommon Features

These are features that are much less common.

- All values are semantically immutable, but Roc's optimizer does [opportunistic mutation](https://www.roc-lang.org/docs/main/langref/expressions/#opportunistic-mutation) behind the scenes to speed up common situations where mutating would not be observable.
- Zero-allocation lambdas [heap allocation that is]
- Binary algebraic effects
- Related: Supply-chain attack resilience for packages
- Platforms and applications
- Shared build and test cache out the box (no node_modules/target/etc.)
- Inferred parsers and encoders that etc.

## Get Started

Start with the [official Roc tutorial](https://www.roc-lang.org/tutorial/), and keep the [language reference](https://www.roc-lang.org/docs/main/langref/) handy as you explore.

For hands-on practice, try [Exercism's Roc track](https://exercism.org/tracks/roc), with free exercises and personal mentoring.

<div class="showcase-media">
<figure>
<a href="https://exercism.org/tracks/roc"><img src="assets/showcase/exercism-roc.png" alt="Exercism's Roc track, offering 139 exercises with automatic code analysis and free personal mentoring." width="2086" height="874" loading="lazy"></a>
</figure>
</div>

[Join us on Roc Zulip](https://roc.zulipchat.com/) to ask questions, get help, and share what you build. Beginners are welcome!

## What's Next?

The next release is planned to be Roc 0.1.1, with bugfixes and performance improvements based on issues people have already reported on 0.1.0. We also publish automated [nightly releases](https://github.com/roc-lang/nightlies/releases) if you want to try the latest from the previous day's `main`, using the most recent commit that passed CI.

Beyond that, here are some things we plan to work on or investigate:

- Concurrency primitives. Platforms like Roux already run Roc code in parallel; we want to make more concurrency patterns convenient to express in Roc.
- Clearer test output, support for simulating effects and testing real effects, and fuzz testing.
- A built-in debugger, building on the DWARF debug information we already emit for external debuggers.
- Exploring proofs as another way to verify Roc programs.
- Faster cold builds and optimized builds. Unoptimized rebuild times were the priority for 0.1.0.

It's taken a long time to get this foundation in place, but 0.1.0 is just the beginning for Roc!
