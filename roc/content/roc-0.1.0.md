# After eight years, Roc version 0.1.0

After eight years of development, the [Roc programming language](https://roc-lang.org) finally has its first numbered release: version 0.1.0!

There are too many contributors to thank for all their incredible work on the road to this milestone, but I at least want to mention (in alphabetical order) [Agus Zubiaga](https://github.com/agu-z), [Anthony Bullard](https://github.com/gamebox), [Anton-4](https://github.com/Anton-4), [Aurélien Geron](https://github.com/ageron), [Ayaz Hafiz](https://github.com/ayazhafiz/), [Brendan Hansknecht](https://github.com/bhansconnect), [Brian Carroll](https://github.com/brian-carroll), [Folkert de Vries](https://github.com/folkertdev), [Hannes](https://github.com/hasnep) [Jack Scully](https://github.com/GW-Jack), [Jared Ramirez](https://github.com/jaredramirez), [Jasper Woudenberg](https://github.com/jwoudenberg), [Jelle Teeuwissen](https://github.com/JTeeuwissen), [Josh Warner](https://github.com/joshuawarner32), [JRI98](https://github.com/JRI98), [Luke Boswell](https://github.com/lukewilliamboswell/), [MagicMan](https://github.com/InvisOn), [Niclas Åhdén](https://github.com/niclas-ahden), [notramo](https://github.com/notramo), [Sam Mohr](https://github.com/smores56), [Stephan](https://github.com/stephdin), and [Steve Howell](https://github.com/showell). Thank you all so much!

## What is Roc?

Roc is a functional programming language designed to [compile faster than Go](todo-link-to-the-section-below-on-build-times), produce programs that [run almost as fast as Rust](https://rtfeldman.com/fp-vs-c), and give you security and reliability guarantees you can't find in any mainstream language today. You can learn a lot more about the details on [roc-lang.org](https://www.roc-lang.org). Start with the [Roc tutorial](https://www.roc-lang.org/tutorial), then practice with [Exercism’s Roc track](https://exercism.org/tracks/roc). I’ll go into more detail about the language below, but first, let’s see what the community has been building.

## COMMUNITY SHOWCASE GOES HERE

Roc is designed for a variety of use cases, and these community creations demonstrate it: [a full-stack Web framework](#joy-web-framework), [native macOS and Windows app frameworks based on reactive signals](#roc-native-macos-roc-native-windows), [a 3D game engine](#rocco), [a reactive notebook](#roclet), [a native GUI platform running apps on an e-ink tablet](#kite), [a chat client](#roc-chat), [a Game Boy Advance emulator](#birbgba), [commercial screenwriting software](#bliss-writer), [an immediate-mode UI library](#terrocotta), [a Web framework for hypermedia apps](#roux), [a bindings generator for Godot and related game engines](#gdextension-roc), [a CLI for reproducible development environments and machines](#kai), [a Redis client](#roc-redis), and [an HTTP API and backend server platform](#roxum).

<article class="showcase-card" aria-labelledby="joy-web-framework" markdown="1">

<div class="showcase-header" markdown="1">
### [Joy Web Framework](https://github.com/niclas-ahden/joy)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/niclas-ahden.jpg" alt="Niclas Åhdén" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/524503-Niclas-Åhdén">Niclas Åhdén</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [roc-native-macos](https://github.com/lukewilliamboswell/roc-native-macos), [roc-native-windows](https://github.com/lukewilliamboswell/roc-native-windows)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/luke-boswell.jpg" alt="Luke Boswell" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/515757-Luke-Boswell">Luke Boswell</a></figcaption>
</figure>
</div>
</div>

Platforms for building native macOS and Windows applications in Roc, using reactive signals for state updates. The macOS platform uses AppKit controls with a Swift host; the Windows platform uses Win32 controls with a Rust host. Luke hasn’t made a Linux version yet.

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

<div class="showcase-header" markdown="1">
### [Rocco](https://github.com/Pixelsprout/rocco-engine)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/braeden-foster.jpg" alt="Braeden Foster" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1004992-pixelsprout">Braeden Foster</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [Roclet](https://github.com/ageron/roclet)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/aurelien-geron.jpg" alt="Aurélien Geron" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/734214-Aurélien-Geron">Aurélien Geron</a></figcaption>
</figure>
</div>
</div>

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

<article class="showcase-card" aria-labelledby="kite" markdown="1">

<div class="showcase-header" markdown="1">
### [Kite](https://github.com/grayrest/kite)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/karl.jpg" alt="Karl" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/705503-Karl">Karl</a></figcaption>
</figure>
</div>
</div>

A native GUI platform with an Elm-style programming model, Tailwind-like styling, animation, and rich text. Karl also runs it on an Android e-ink tablet, where he has built apps including a PDF reader and a shorthand practice tool.

<div class="showcase-media">
<figure>
<img src="assets/showcase/kite-eink.jpg" alt="A shorthand practice application running on Karl’s e-ink tablet." loading="lazy">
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

<div class="showcase-header" markdown="1">
### [roc-chat](https://github.com/showell/roc-chat)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/steve-howell.jpg" alt="Steve Howell" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1009034-Steve-Howell">Steve Howell</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [birbGBA](https://github.com/zhenweigc/birbGBA)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/zhen.jpg" alt="zhen" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1223908-zhen">zhen</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [Bliss Writer](https://blisswriter.app/)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/ofekd.jpg" alt="ofekd" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1206227-ofekd">ofekd</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [Terrocotta](https://github.com/obust/terrocotta)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/romain-lepert.jpg" alt="Romain Lepert" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/680911-Romain-Lepert">Romain Lepert</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [Roux](https://github.com/Eldhus/roux)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/zak-kohler.jpg" alt="Zak Kohler" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1190255-Zak-Kohler">Zak Kohler</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [gdextension-roc](https://github.com/scottc/gdextension-roc)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/scott-campbell.jpg" alt="Scott Campbell" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/683808-Scott-Campbell">Scott Campbell</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [Kai](https://github.com/thebrandonlucas/kai)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/brandon-lucas.jpg" alt="Brandon Lucas" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/1101104-blu">Brandon Lucas</a></figcaption>
</figure>
</div>
</div>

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

<div class="showcase-header" markdown="1">
### [roc-redis](https://github.com/jaredramirez/roc-redis)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/jared-ramirez.jpg" alt="Jared Ramirez" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/dm/341568-Jared-Ramirez">Jared Ramirez</a></figcaption>
</figure>
</div>
</div>

A binary-safe Redis client that can be used from different Roc platforms. Jared isn't aware of anyone using it in the wild yet.

Throughput as a percentage of redis-rs (100%; higher is better), from the [roc-redis benchmark results](https://github.com/jaredramirez/roc-redis#benchmarks). Each SET+GET, MSET/MGET, hash roundtrip, and pipelined pair counts as one operation; pipelines contain up to 100 operations.

<div class="redis-chart-container">
<figure class="redis-chart">
<figcaption class="visually-hidden">Throughput vs. redis-rs, by experiment. Higher is better.</figcaption>
<ul class="redis-chart-legend" aria-hidden="true">
<li><span class="redis-dot redis-roc"></span>roc-redis</li>
<li><span class="redis-dot redis-go"></span>go-redis</li>
<li><span class="redis-dot redis-c"></span>hiredis</li>
<li><span class="redis-dot redis-python"></span>redis-py</li>
<li><span class="redis-line redis-rust"></span>redis-rs</li>
</ul>
<div class="redis-chart-body" aria-hidden="true">
<span class="redis-axis-title">Throughput vs. redis-rs</span>
<div class="redis-chart-plot">
<div class="redis-gridline" style="bottom: 0.000000%"><span>0%</span></div>
<div class="redis-gridline" style="bottom: 16.666667%"><span>20%</span></div>
<div class="redis-gridline" style="bottom: 33.333333%"><span>40%</span></div>
<div class="redis-gridline" style="bottom: 50.000000%"><span>60%</span></div>
<div class="redis-gridline" style="bottom: 66.666667%"><span>80%</span></div>
<div class="redis-gridline redis-baseline" style="bottom: 83.333333%"><span>100%</span></div>
<div class="redis-gridline" style="bottom: 100.000000%"><span>120%</span></div>
<div class="redis-experiments">
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 76.506518%; left: 24%" title="roc-redis: 91.8%"></span>
<span class="redis-dot redis-go" style="bottom: 63.313400%; left: 50%" title="go-redis: 76.0%"></span>
<span class="redis-dot redis-c" style="bottom: 83.127211%; left: 63%" title="hiredis: 99.8%"></span>
<span class="redis-dot redis-python" style="bottom: 24.776397%; left: 76%" title="redis-py: 29.7%"></span>
<span class="redis-experiment-label">ping_sequential</span></div>
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 77.885305%; left: 24%" title="roc-redis: 93.5%"></span>
<span class="redis-dot redis-go" style="bottom: 66.024492%; left: 50%" title="go-redis: 79.2%"></span>
<span class="redis-dot redis-c" style="bottom: 85.068698%; left: 63%" title="hiredis: 102.1%"></span>
<span class="redis-dot redis-python" style="bottom: 24.811828%; left: 76%" title="redis-py: 29.8%"></span>
<span class="redis-experiment-label">set_get_sequential</span></div>
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 77.172267%; left: 24%" title="roc-redis: 92.6%"></span>
<span class="redis-dot redis-go" style="bottom: 65.552278%; left: 50%" title="go-redis: 78.7%"></span>
<span class="redis-dot redis-c" style="bottom: 83.415274%; left: 63%" title="hiredis: 100.1%"></span>
<span class="redis-dot redis-python" style="bottom: 26.753523%; left: 76%" title="redis-py: 32.1%"></span>
<span class="redis-experiment-label">incr_sequential</span></div>
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 80.246941%; left: 24%" title="roc-redis: 96.3%"></span>
<span class="redis-dot redis-go" style="bottom: 76.499760%; left: 50%" title="go-redis: 91.8%"></span>
<span class="redis-dot redis-c" style="bottom: 88.292005%; left: 63%" title="hiredis: 106.0%"></span>
<span class="redis-dot redis-python" style="bottom: 8.355923%; left: 76%" title="redis-py: 10.0%"></span>
<span class="redis-experiment-label">ping_pipeline</span></div>
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 77.248278%; left: 24%" title="roc-redis: 92.7%"></span>
<span class="redis-dot redis-go" style="bottom: 67.874004%; left: 50%" title="go-redis: 81.4%"></span>
<span class="redis-dot redis-c" style="bottom: 87.148183%; left: 63%" title="hiredis: 104.6%"></span>
<span class="redis-dot redis-python" style="bottom: 24.846503%; left: 76%" title="redis-py: 29.8%"></span>
<span class="redis-experiment-label">mset_mget_sequential</span></div>
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 78.638806%; left: 24%" title="roc-redis: 94.4%"></span>
<span class="redis-dot redis-go" style="bottom: 67.110195%; left: 50%" title="go-redis: 80.5%"></span>
<span class="redis-dot redis-c" style="bottom: 86.644178%; left: 63%" title="hiredis: 104.0%"></span>
<span class="redis-dot redis-python" style="bottom: 24.787606%; left: 76%" title="redis-py: 29.7%"></span>
<span class="redis-experiment-label">hash_roundtrip_sequential</span></div>
<div class="redis-experiment">
<span class="redis-dot redis-roc" style="bottom: 75.999679%; left: 24%" title="roc-redis: 91.2%"></span>
<span class="redis-dot redis-go" style="bottom: 79.861327%; left: 50%" title="go-redis: 95.8%"></span>
<span class="redis-dot redis-c" style="bottom: 88.837795%; left: 63%" title="hiredis: 106.6%"></span>
<span class="redis-dot redis-python" style="bottom: 9.440995%; left: 76%" title="redis-py: 11.3%"></span>
<span class="redis-experiment-label">set_get_pipeline</span></div>
</div>
</div>
</div>
<div class="visually-hidden">
<table>
<caption>Throughput as a percentage of redis-rs</caption>
<thead><tr><th scope="col">Experiment</th>
<th scope="col">roc-redis</th>
<th scope="col">redis-rs</th>
<th scope="col">go-redis</th>
<th scope="col">hiredis</th>
<th scope="col">redis-py</th>
</tr></thead><tbody>
<tr><th scope="row">ping_sequential</th>
<td>91.8%</td>
<td>100.0%</td>
<td>76.0%</td>
<td>99.8%</td>
<td>29.7%</td>
</tr>
<tr><th scope="row">set_get_sequential</th>
<td>93.5%</td>
<td>100.0%</td>
<td>79.2%</td>
<td>102.1%</td>
<td>29.8%</td>
</tr>
<tr><th scope="row">incr_sequential</th>
<td>92.6%</td>
<td>100.0%</td>
<td>78.7%</td>
<td>100.1%</td>
<td>32.1%</td>
</tr>
<tr><th scope="row">ping_pipeline</th>
<td>96.3%</td>
<td>100.0%</td>
<td>91.8%</td>
<td>106.0%</td>
<td>10.0%</td>
</tr>
<tr><th scope="row">mset_mget_sequential</th>
<td>92.7%</td>
<td>100.0%</td>
<td>81.4%</td>
<td>104.6%</td>
<td>29.8%</td>
</tr>
<tr><th scope="row">hash_roundtrip_sequential</th>
<td>94.4%</td>
<td>100.0%</td>
<td>80.5%</td>
<td>104.0%</td>
<td>29.7%</td>
</tr>
<tr><th scope="row">set_get_pipeline</th>
<td>91.2%</td>
<td>100.0%</td>
<td>95.8%</td>
<td>106.6%</td>
<td>11.3%</td>
</tr>
</tbody></table>
</div>
</figure>
</div>

<details class="showcase-details">
<summary>More about roc-redis</summary>
<p>Measured on November 22, 2026, on one Intel i9-10900KF Linux machine, using Roc 0.1.0 with the speed backend. Results will vary by machine.</p>
<p>The package separates pure command construction and RESP2 decoding from transport: the application supplies byte-reading and byte-writing effects. It includes typed APIs for 405 commands across 18 families, custom reply decoders, and ordered pipelines. Applications own connections, TLS, deadlines, and pooling. The benchmark chart uses the speed backend; the README reports substantially lower pipelined throughput with the dev backend.</p>
<p><a href="https://github.com/jaredramirez/roc-redis">Read more on the project repository</a>.</p>
</details>

</article>

<article class="showcase-card" aria-labelledby="roxum" markdown="1">

<div class="showcase-header" markdown="1">
### [Roxum](https://github.com/KouYuume/roxum)

<div class="showcase-author">
<figure>
<img class="showcase-portrait" src="assets/showcase/kaza.jpg" alt="kaza" width="32" height="32" loading="lazy">
<figcaption><a href="https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/near/640524587">kaza</a></figcaption>
</figure>
</div>
</div>

A web server platform with typed handlers, tags, and staged middleware.

<details class="showcase-details">
<summary>More about Roxum</summary>
<p>Roxum focuses on independently deployable HTTP APIs and backend services. Typed extractors and automatic JSON encoding reduce request-handling boilerplate, while pure domain functions keep business logic testable. Middleware can run at different request stages, and routes can carry application-defined tags. Integrations cover PostgreSQL, outbound HTTP, CORS, cookies, rate limits, and tracing; the project remains under development.</p>
<p><a href="https://github.com/KouYuume/roxum">Read more on the project repository</a>.</p>
</details>

</article>

<script src="assets/showcase/youtube-preview.js" defer></script>

### Other Packages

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
- [**roc-regex**](https://github.com/grayrest/roc-regex) is a regular-expression engine written in Roc.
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

#### Scott Campbell

- [**goose-roc**](https://github.com/scottc/goose-roc) experiments with hosting Roc applications in Goose, including a console example and a work-in-progress mini-Doom port.
- [**roc-build**](https://github.com/scottc/roc-build) runs build tasks in parallel according to their dependency graph, using a Zig host.
- [**roc-platform-patcher**](https://github.com/scottc/roc-platform-patcher) injects middleware into already-distributed platforms, enabling instrumentation, effect interception, and testing even when a platform's source is unavailable.

## More about the language

### Common Features

These are some features Roc has that can be found in several other languages.

- Cross-compiling to static binaries out-the-box just like Go, including to Linux with no deps like Alpine Linux.
- [Sum types](https://www.roc-lang.org/docs/main/langref/tag-unions/) with [pattern matching](https://www.roc-lang.org/docs/main/langref/pattern-matching/) and [exhaustiveness checks](https://www.roc-lang.org/docs/main/langref/pattern-matching/#exhaustiveness).
  - You don't have to declare them up front; they can be [anonymous and structural](https://www.roc-lang.org/docs/main/langref/tag-unions/#structural-tag-unions). Same with [records](https://www.roc-lang.org/docs/main/langref/records/#structural-records).
- All values are semantically immutable, but Roc's optimizer does [opportunistic mutation](https://www.roc-lang.org/docs/main/langref/expressions/#opportunistic-mutation) behind the scenes to speed up common situations where mutating would not be observable.
- Simple, [sound](https://en.wikipedia.org/wiki/Type_safety#Definitions) type system.
    - No `null` or `any` (or equivalent of either).
    - Type annotations are optional. Roc's type inference is principal and decidable, meaning it always correctly infers the most flexible correct type.
- Comptime
- Testing, building, package management, formatting, all out-the-box.
- Test caching

### Uncommon Features

These are features that are much less common.

- Opportunistic mutation
- Zero-allocation lambdas [heap allocation that is]
- Binary algebraic effects
- Related: Supply-chain attack resilience for packages
- Platforms and applications
- Shared build and test cache out the box (no node_modules/target/etc.)
- Inferred parsers and encoders that etc.

Its tagline is _fast_, _friendly_, _functional_ (fast as in builds fast and runs fast, friendly as in user-friendly, and functional as in programming). Like Go, it has automatic memory mangagement (although automatic reference counting, like Swift, or Rust's `Arc`, instead of a tracing collector) and compiles to either machine instructions or WebAssembly. You can cross-compile to static binaries, such as building an executable for 32-bit Alpine Linux from a 64-bit ARM Mac. Roc has no stateful runtime and has excellent Dead Code Elimination; Hello World can be _________ KB on _________ and __________ in WebAssembly.

- It's designed to be used in a wide variety of domains. In the Community Showcase above, you can find examples of high-performance Web servers, native GUIs, games, scripts, notebooks, nix derivations, embedded, etc.
- It builds fast and runs fast, and tests finish fast because a module's tests only get rerun if their outputs could change. (Real-world benchmarks below.)
  - Goal: "build faster than Go and run almost as fast as C" - measurements below
  - It compiles to machine code or to WebAssembly
  - WebAssembly binaries are typically smaller than the Rust and C++ equivalents, while running almost as fast. Below you can see comparisons to Rust, C++, and JavaScript, all running in the browser. [Note: explain how if you're not doing polymorphism or higher order functions, e.g. just working on raw bytes, you're ~only paying for bounds checks. I guess that might not be true for builtins, hm. Maybe if they get inlined tho? Yeah like list ops should prob always get inlined.]
- There is no `null` (or equivalent) or `any` (or equivalent) and the type system is sound. Type inference is principal and decidable, meaning it's always guaranteed to correctly infer the most flexible type that's still correct.
- Pattern matching etc.
- Test results get cached, so a module's tests only rerun when the outcomes could possibly change. This can make "run all tests" feedback loops extremely fast.
- It's fully memory-safe, the type system is sound, and it accurately infers when functions are pure.
  - Pure functions can run at compile time, allowing for static metaprogramming whose results are cached (like tests) and only rerun when their answers could possibly change. Examples below.
  - Roc's standard library is built around semantically immutable values and pure functions, but the compiler uses opportunisric mutation optimizations behind the scenes to make them fast at runtime.
- Easy to embed in code bases written in other languages.
  - Roc has no stateful runtime.
  - roc glue generates bindings. Here are examples in [languages].
- [what else is rad?!]

## Build fast, run fast, test fast

Fast feedback loops are great, and they're a major priority for Roc. The goal is that Roc code should build fast ([with hot reloading](TODO: link to hot reloading in earlier blog post) if you like), the compiled programs should run fast, and test suites should finish fast. That last one involves:

- **Fast builds** - every test run starts with a build; if builds are slow, tests will be slow.
- **Fast runs** - every test run executes compiled code; if it executes slowly, tests will be slow.
- **Cached outcomes** - even if tests build fast and run fast individually, a large enough quantity of tests being built and run can still add up to a slow feedback loop.

`roc test`, much like `go test` and other build-aware test runners, caches test outcomes and only reruns a source file's tests if their outcomes could actually change. The compiler similarly caches building and type-checking work too. All of those caches are keyed on source code content, so any git worktrees with Roc source files in common automatically benefit from the shared cache. The compiler automatically cleans up old cache files so they don't fill up your disk.

I took [a survey on Roc Zulip](TODO: link to the survey on zulip) asking everyone to share their `roc test` times after editing a relevant source file. The edit means that *some* tests would need to be re-run, but others could be safely skipped because their outcomes couldn't have changed since the last run. Here are the results, plotted against total lines of code in the code base (and you can hover over each dot to see how many tests were in the suite): [IDEA: could we have roc test print out how many tests were cached and how many actually re-ran?]

[NOTE: shoutout to Elm, the language that directly inspired Roc - fastest build times in the business! We aren't that fast, but this is 0.1.0, not 1.0.0.]

Keep in mind, these are generally hobby projects that won't have test suites as big as production-grade applications. But then again, the more tests you have, the more tests `roc test` will likely skip due to being unaffected by the changes you made since the last run. [something about LoC and/or tests and how big each of them is, e.g. roc-pdf is generating massive pdf documents in its tests]

To oversimplify, the way that Roc is able to build fast, run fast, and test fast is:

- Optimized builds monomorphize, use [lambda set specialization](https://www.cs.princeton.edu/~mpmilano/publication/lss/) for stack-allocated closures everywhere, and run LLVM optimizations. This does not build fast, but [it does run fast](https://rtfeldman.com/fp-vs-c)—becuase it's compiling down to roughly the same representations and optimizations that Rust and C++ use.
- Development builds instead compile polymorphic types roughly the way Go does, closures get boxed except when being passed directly to functions, and we use our own straight-to-machine-instruction code generator instead of LLVM. This does not run as fast, but it does build fast—because it's using roughly the same build and runtime strategies that Go does, except with Swift-style automatic reference counting (to enable [oppportunistic mutation](https://www.roc-lang.org/docs/main/langref/expressions/#opportunistic-mutation) and avoid GC pauses) instead of the tracing garbage collector Go uses.
- Caching avoids unnecessarily redoing build work, or rerunning tests whose outcomes wouldn't change.

### When won't this hold?

Roc has no memory-unsafe operations, and also has no equivalent of Rust's `unsafe` to opt into them. This means no matter how fast Roc gets, its programs will have a lower performance ceiling than C or Rust because they can trade memory safety for performance and Roc can't.

The caching is helpful

## Community Showcase (all built in Roc)

Roc aims to be a _fast, friendly, functional_ language. [Fast](https://www.roc-lang.org/fast) meaning it builds fast (general goal: sub-second rebuilds even on big projects; measurements in the next section) and runs fast (general goal: "faster than Go, [not quite as fast as C](https://rtfeldman.com/fp-vs-c)"). [Friendly](https://www.roc-lang.org/friendly) as in user-friendly with a friendly community. [Functinal](https://www.roc-lang.org/functional) as in functional programming. (Those links include more specifics on what we mean by those, and I'll get into more details below.)

Most of Roc's community today hangs out on [Roc Zulip](https://roc.zulipchat.com), and I asked people there to share interesting things they'd built using the Nightly Releases leading up to the 0.1.0 release. Here's a selection of them broken down into Web, Native UI, Games, and Packages:

### Web

[**Joy**](http://github.com/niclas-ahden/joy) is the most battle-tested full-stack Web framework in Roc's ecosystem. Its creator, Niclas, gave an hourlong interview about how he's been using it for paid production work over the past 2 years:

[embedded YT video: https://youtu.be/12yVcgQHAK0?si=cuFqb2BOt0Z0yrF8]

[**Roux**]() is a newer Web server by [Zak Kohler](https://github.com/y2kbugger), with [very impressive benchmarks](https://fourneau.y2kbugger.com/) that put it way ahead of not only Go, but also Rust's popular [axum](https://docs.rs/axum/latest) framework, and just behind forneau-zig (which Zak also made, and which Roux uses under the hood).

[repro of one of Forneau's benchmark graphs from https://fourneau.y2kbugger.com/]

### Native UI

[**Bliss Writer**]() is a commercial writing app for screenwriters, written in Roc. It's closed-source, but you can [try it out for free](https://blisswriter.app/download) and read [its author's Roc experience report](https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/topic/Bliss.20Writer.20--.20Screenwriting.20Software/with/633698008) on [Roc Zulip](roc.zulipchat.com). An excerpt from the experience report:

> Performance is great. Memory usage is about 35MiB down from 350MiB *[in the original [Bun](https://bun.com/) implementation]*. Pure UI frames render in about 1.3ms for 700-800 fps on my laptop, with typing currently at 120-180 fps. I expect those are modest numbers that can be greatly improved. If you download it you can use Ctrl+Alt+Shift+0 to see a frame-time monitor.

[Bliss Writer Screenshot]

[**roc-ray**], by Luke Boswell, is the most mature Roc GUI [platform](https://roc-lang.org/platforms). It's designed for games, as it is a Roc interface to the [Raylib](https://www.raylib.com/) game programming library.

[Video of Roc-Ray]

[**roc-gui**] is a newer platform Luke Boswell made for Native GUI development, building on the experience he gained building roc-ray.

[**restricted**](https://codeberg.org/removewingman/restricted-roc) lets you build CLIs where parts of the program are restricted in what [effects](https://www.roc-lang.org/docs/main/langref/functions#effectful-functions) (e.g. I/O operations) are allowed to be performed. Its API is similar to that of [basic-cli](http://github.com/roc-lang/basic-cli), which doesn't have a concept of effect restrictions, but which is the most common foundation used to build CLIs in Roc today.

### Games


### Packages

[**roc-pg**] 

## What's in 0.1.0?

You can [download the Roc 0.1.0 CLI](https://www.roc-lang.org/install) for macOS, Windows, Linux, FreeBSD, OpenBSD, and NetBSD. It's also available on Homebrew, Nixpkgs, and WinGet.

These CLI subcommands give you an idea of what it offers out-the-box:

* `roc check` type-checks your program and reports errors.
    * Roc's type system is [sound](https://en.wikipedia.org/wiki/Type_safety), includes things like function purity inference and [anonymous sum types](https://www.roc-lang.org/docs/main/langref/tag-unions/) with [exhaustive pattern matching], and does not have the [billion-dollar mistake](https://en.wikipedia.org/wiki/Null_pointer#History).
    * It also runs [compile-time evaluation](https://www.roc-lang.org/docs/main/langref/compile-time/) (of [pure functions](https://www.roc-lang.org/docs/main/langref/functions/#pure-functions) only) and reports if anything [crashed](https://www.roc-lang.org/docs/main/langref/errors/#crashing).
    * Friendly error messages are an explicit goal, as they are with [Elm](https://elm-lang.org)—the main language that inspired Roc's design, and one which is [nearing a different release involving the numbers 1 and 0](https://elm-lang.org/news/another-step-towards-elm-v1).
* 





## Build Fast, Run Fast

I mentioned earlier that we're aiming for sub-second rebuilds even on big projects, and for running "faster than Go, not quite as fast as C." I've previously written about [how close we've gotten to C](https://rtfeldman.com/fp-vs-c) in one real-world example, but I didn't get into build times.

For 0.1.0, the main focus has been _rebuild times_ in unoptimized development builds—that is, when you've already built the project at least once, you make a change somewhere in the source code, and then build again. This is different from a _cold build_ in which there are no compilation artifacts cached on disk from previous builds. Unoptimized development rebuilds like this are by far the most common, making them the most broadly beneficial number to optimize.

Here are the rebuild times we're seeing on some current Roc code bases ranging in size between ________ and _________ lines of code.

[graph]

These were measured using a new compilation system for development builds, which builds faster but produces slower programs. (Specifically, it takes the same Roc code that we would normally monomorphize and do lambda set specialization on, and makes it use traditional dictionary-passing runtime polymorphism and heap-allocated closures instead.) The implementation is less than a month old, so there's a lot of performance optimization work still to do!

## Real-World Build Times Survey

I posted a [build times survey in Roc Zulip](https://roc.zulipchat.com/#narrow/channel/397893-announcements/topic/build.20times.20survey) and here were the development rebuild times (in lines per second) that people reported, on a variety of hardware and on code bases ranging from _____ to _______ lines of code:

[results, ideally including LoC, ideally all on the same Roc Nightly build - verified with `roc version`, and with the same instructions for how to do timings. Ask about lines of code w/o comments via `roc loc` and also what hardware they're running on. Also, update that link to the Zulip thread to be on the specific thing I posted. Actually maybe instead of lines/s the graph can just be a scatter plot where x-axis is lines of code and y-axis is cold rebuild time, so you can see if rebuild time is linear or sub-linear or super-linear etc. Oh maybe I should ask for one edit on main.roc and another in a file that you'd expect to be worst-case - as in, something that's imported, directly or indirectly, by tons of other modules, meaning they'd all need to get rebuilt too, and you edit something that's exposed publicly. Also I should ask about --no-cache build time for cold numbers.]

There's plenty of room for improvement here, as these numbers are from [a recently rewritten compiler](https://rtfeldman.com/rust-to-zig) with a development build system that's less than a month old. There's a ton of unoptimized code in there, and I'm excited to get these numbers lower!









## Build Fast, Run Fast ( separate post? )

I mentioned earlier that we're aiming for sub-second rebuilds even on big projects, and for running "faster than Go, not quite as fast as C." I've previously written about [how close we've gotten to C](https://rtfeldman.com/fp-vs-c) in one real-world example, but I didn't get into build times there.

Our general design philosophy around builds is pretty typical:
- During normal development, we skip performance optimizations to get faster builds.
- For releases, we run optimizations that make the program run faster at the cost of a slower build.

However, the way we implement this is pretty unusual. 

### `roc check`

If you run the `roc check` command, here's what Roc's compiler does:

1. Parsing the syntax of the .roc files
2. Resolving imports and names, and reporting any errors 
3. Inferring and checking types, and reporting any errors
4. Performing compile-time evaluation of any (!) expression that can be evaluated at compile-time, and reporting any crashes still at compile time.

The first 3 are standard, but the last one is not. Roc's compile-time evaluation of constants works on any value (even heap-allocated ones like strings, unlike something like `const fn` in Rust), and is guaranteed only to execute pure functions, so it's both safe and completely deterministic. 

This might sound like a performance optimization, but people have used it for ergonomics too, such as roc-pg reading database schema dump snapshots and translating it into compile-time validation of SQL queries in plain Roc strings, including checking column types against the types of the Roc values that will be passed into query parameters.

### `roc build`

If you run `roc build` without optimizations, the compiler does a `roc check` and then runs these additional steps:

1. Use static dispatch to resolve all method-style calls into plain function calls.
2. Calculate the memory layouts of structural types like Roc's anonymous records, anonymous tuples, and anonymous sum types.
3. Perform automatic reference counting, escape analysis, and borrow inference.
4. Generate either machine instructions or WebAssembly bytecode (depending on what you are or aren't cross-compiling to).

Putting all these steps together, this is pretty similar to what languages like Go and Swift do (Go does some limited compile-time evaluation, and Swift does automatic reference counting but not borrow inference). We're able to cache 

### Optimized Builds

Optimized build, such as `roc build --opt=speed` or `--opt=size` (to make the compiled program smaller; commonly used for WebAssembly), does the same `roc check` work, but then takes a very different path:

1. Monomorphize types by specializing each function call into a version that has all its type parameters resolved.
2. Use static dispatch to resolve all method-style calls into plain function calls.
3. Infer the maximum capture size of each lambda in the program, based on how it's used
4. Specialize each lambda's capture (this is known as _lambda set specialization_)
5. Calculate memory layouts 
6. Perform automatic reference counting, escape analysis, and borrow inference.
7. Perform Roc-specific compiler optimizations
8. Generate either machine instructions or WebAssembly bytecode via LLVM, with its own optimizations enabled

The monomorphization and lambda set specialization work means that we end up with something that's very close to Rust: our functions are all monomorphic, any closure captures are stack-allocated, there is no dictionary-passing for runtime polymorphism anywhere (like there is in dev builds), and the main difference is that we have no borrow-checking result to guarantee that we know exactly where all lifetimes begin and end. (So we do automatic reference counting.)

Not only is this more steps, the steps aren't as amenable to parallelization or caching. 

In development builds, as soon as a module is done with type-checking, we can immediately start building its functions. In monomorphized builds, we can't quite do that, because the specialization process has to start from the program root in order to know what specialized versions of things we even need. 

> There is some work we *could* do earlier, such as calculating layouts for types that are
> already monomorphic, but this has the downside of doing potentially wasted work that will 
> need to be dead-code-eliminated later if no specialization ends up reaching those types.

Since both monomorphization and lambda sets run across module boundaries, not only can we not
parallelize modules as efficiently, we also can't cache their outputs as straightforwardly. 
In dev builds, we write one cache file per module (with various different cache files depending
on what stage of the process we're in). This simply isn't possible with optimized builds.

I actually did try caching monomorphic builds first, before ending up on the "don't specialize"
strategy for dev builds. It worked to some degree, but the caches were very complicated, expensive
to write (cold build times got a lot slower, mostly because of all the work being done to produce
cache files for the sake of rebuilds later), and brittle. They also didn't result in builds nearly as fast as the "don't specialize" approach did.

If you think about it, there was never any reason that Roc with this "boxy" compilation strategy (I named it "boxy" in the code base because it boxes closures, making it more _boxy_ than the Lambda Set Specialization bckend) to be any slower than something like Go or OCaml. Those languages have a reputation for building fast, and when doing dictionary passing for polymorphism and boxed closure captures, Roc would have no on-paper disadvantages other thant compile-time evaluation of constants—which of course varies greatly in significance depending on the code base.


We have achieved sub-second builds on multiple sizable projects, including some with hundreds of thousands of lines of code, but we're still not building as fast as I'd like. One factor I hadn't anticipated when I set the sub-second target is that people are using (and getting more value out of) our compile-time evaluation a lot more than I expected. I absolutely love that, don't get me wrong! But it does mean more work is happening at build time, which makes these goals harder to achieve.

Jonathan Blow has talked about build times in conjunction with serious compile-time execution in the context of the language he developed alongside his newly-released game, Order of the Sinking Star. That code base is apparently around 300K lines of code, uses compile-time execution quite a bit, and builds (on what I'm assuming is either a gaming laptop or a Threadripper desktop; I'm not sure which) in about 2 seconds—and that is a _cold build,_ as that compiler doesn't cache compilation artifacts to disk.

Those numbers mean a type-checking compiler has already achieved 150K lines of code per second, cold, while doing substantial compile-time execution work, and their target is 1 million lines per second. Obviously Roc is a very different language (e.g. we have full type inference and automatic reference counting, which is more work that happens at build time, although I haven't used that language and don't know what work it has to do that Roc's compiler doesn't), but I can't think of a reason not to aim for 1 million lines of code per second in the long term—although I'm fine with caches being involved.

As of version 0.1.0, we have a ways to go. We're seeing 100K lines per second on the high end, and closer to 10K on the low end. 






I started designing Roc in 2018, the first commit was January 2019, and since then the plan has been to hold off on numbered releases until the language was stable enough that we weren't making breaking changes all the time. Nowadays breaking changes are few and far enough between that I no longer expect following [semantic versioning](https://semver.org) to be a big time sink for development, so the time has finally come for a numbered release.

> Roc programmers can still expect *some* breaking changes in the future (0.1.0 is not 1.0.0, after all) but we currently have no major changes planned to the language's syntax or semantics. I don't want to make promises for an 0.1.0 language, but based on everything we know today, if a big breaking change to Roc does happen sometime in the future, I'll be as surprised as anyone else!

## Build Fast, Run Fast

Roc's tagline is "Fast, Friendly, Functional."

My goal has always been for Roc to be a language that builds fast *and* runs fast (faster than Go in both dimensions, for example), even though Roc is a language with automatic memory management and compile-time evaluation. In my last post I showed a Roc DEFLATE package benchmarking within 10% of C's libdeflate on libdeflate's own test suite, and I'll have a bit of Roc webserver benchmarks here, but in this post I'm mainly focusing on build times - while sharing some of the things people have already built with Roc!

- libraries by maturity
- joy, roc-ray, roc-deflate - most mature
- Rocstache, Roux, roc-pdf, roc-godot, kai - wip
- roc-gui, roc-pg - experimental

- godot with wip game: https://roc.zulipchat.com/#narrow/channel/302903-platform-development/topic/godot/near/632159886
- NOTE: want to also put Rocstache framework (Roux might be the name?) with the errors on the page thing, looks super cool. Maybe show both side by side? Also benchmarks look cool: https://fourneau.y2kbugger.com/
- also, should probably say that these are cool but not as battle-tested as Joy, which has been used in production for a couple years.
- also terroccotta - ide at 240 fps https://roc.zulipchat.com/#narrow/channel/304902-show-and-tell/topic/Terrocotta/near/631432191

First, let's continue the tradition of [embedding WebAssembly Roc games to kick off a post about compiler progress](https://rtfeldman.com/rust-to-zig). Here's [pinterm](https://github.com/pmarreck/pinterm) by Peter Marreck, a TUI game he made and then ported to WebAssembly so you can play in the browser:

[pinterm]

This game has _______ lines of code, and rebuilding it after an edit to the main game loop takes ________ on my 2021 M1 MacBook Pro. Roc does hot code loading automatically without needing anything configured, so you can see how smoothly I can make tweaks to the running game: 

[Video] 

Note that 

Here's an unrelated post from Braeden Foster that walks you through making a 3D game with Roc using the Rocco game engine he's developing: https://pixelsprout.dev/devlog/walking-through-the-entity-game/

The example game in that post is only _______ lines of Roc code, and rebuilding after an edit to the main game loop takes _______. The game takes longer to launch then pinterm because of the 3D assets, (Braeden implemented the underlying 3D game engine platform in Odin) which makes the hot loading even more noticeably helpful:

[video] 


## What's in 0.1.0?
