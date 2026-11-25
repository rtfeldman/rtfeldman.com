# After eight years, Roc version 0.1.0

After eight years of development, the [Roc programming language](https://roc-lang.org) finally has its first numbered release: version 0.1.0!

There are too many contributors to thank for all their incredible work on the road to this milestone, but I at least want to mention (in alphabetical order) [Agus Zubiaga](https://github.com/agu-z), [Anthony Bullard](https://github.com/gamebox), [Anton-4](https://github.com/Anton-4), [Aurélien Geron](https://github.com/ageron), [Ayaz Hafiz](https://github.com/ayazhafiz/), [Brendan Hansknecht](https://github.com/bhansconnect), [Brian Carroll](https://github.com/brian-carroll), [Folkert de Vries](https://github.com/folkertdev), [Hannes](https://github.com/hasnep) [Jack Scully](https://github.com/GW-Jack), [Jared Ramirez](https://github.com/jaredramirez), [Jasper Woudenberg](https://github.com/jwoudenberg), [Jelle Teeuwissen](https://github.com/JTeeuwissen), [Josh Warner](https://github.com/joshuawarner32), [JRI98](https://github.com/JRI98), [Luke Boswell](https://github.com/lukewilliamboswell/), [MagicMan](https://github.com/InvisOn), [Niclas Åhdén](https://github.com/niclas-ahden), [notramo](https://github.com/notramo), [Sam Mohr](https://github.com/smores56), [Stephan](https://github.com/stephdin), and [Steve Howell](https://github.com/showell). Thank you all so much!

## COMMUNITY SHOWCASE GOES HERE

## What is Roc?

Roc is a functional programming language designed to [compile faster than Go](todo-link-to-the-section-below-on-build-times), produce programs that [run almost as fast as Rust](https://rtfeldman.com/fp-vs-c), and give you security and reliability guarantees you can't find in any mainstream language today. You can learn a lot more about the details on [roc-lang.org](https://www.roc-lang.org), but here's a quick overview.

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

- It's designed to be used in a wide variety of domains. In the Community Showcase below, you can find examples of high-performance Web servers, native GUIs, games, scripts, notebooks, nix derivations, embedded, etc.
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
