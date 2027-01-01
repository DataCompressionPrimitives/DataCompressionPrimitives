---
layout: default
title: Data Compression Primitives
home: true
permalink: /
---

<section class="hero">
  <div class="eyebrow">Open specification · Reference implementation · Runnable examples</div>
  <h1>Compression is a systems problem. Let's build the primitives together.</h1>
  <p class="lead">
    DCP maps the reusable building blocks behind modern data compression — bit streams,
    entropy coders, transforms, lossy and learned coding, 3D graphics, video, audio, radio
    and more — into one clear, language-agnostic surface anyone can prototype, port and
    teach from.
  </p>
  <div class="actions">
    <a class="button" href="{{ '/implementations.html' | relative_url }}">Browse the catalogue</a>
    <a class="button secondary" href="{{ '/readme.html' | relative_url }}#what-a-full-implementation-covers">Choose a primitive</a>
    <a class="button secondary" href="{{ '/develop.html' | relative_url }}">Read the engineering guide</a>
    <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-Java/">Read the Java docs</a>
    <a class="button secondary" href="https://docs.rs/dcp-rust">Read the Rust docs</a>
    <a class="button secondary" href="https://pypi.org/project/dcp-python/">Read the Python docs</a>
    <a class="button secondary" href="https://rubygems.org/gems/dcp-ruby">Read the Ruby docs</a>
    <a class="button secondary" href="https://pkg.go.dev/github.com/DataCompressionPrimitives/dcp-go/dcp">Read the Go docs</a>
    <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-JS/">Read the JavaScript/TypeScript docs</a>
    <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-CSharp/">Read the C# docs</a>
    <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-C/">Read the C docs</a>
  </div>
</section>

<section class="stats" aria-label="Project at a glance">
  <div class="stat"><strong>184</strong><span>catalogued primitives &amp; features</span></div>
  <div class="stat"><strong>12</strong><span>domain areas from bits to 3D, video &amp; radio</span></div>
  <div class="stat"><strong>20+</strong><span>runnable examples in each reference implementation</span></div>
  <div class="stat"><strong>8 + N</strong><span>reference implementations; your language next</span></div>
</section>

<section class="section">
  <div class="eyebrow">Pick your path</div>
  <h2>Where do you want to start?</h2>
  <p>Every area is broken into small primitives with an expected contract, tests and known gaps. Pick a row and build a prototype.</p>
  <div class="cards">
    <a class="card" href="{{ '/implementations.html' | relative_url }}#core-bit-io-and-bit-values">
      <span class="tag">Core</span>
      <h3>Bits, streams &amp; entropy</h3>
      <p>Bit I/O, variable-length integers, Huffman/ANS/range/context codecs, dictionaries, transforms and integrity.</p>
    </a>
    <a class="card" href="{{ '/implementations.html' | relative_url }}#signal-lossy-learned-and-quantized">
      <span class="tag">Lossy &amp; learned</span>
      <h3>Signals, tensors &amp; latent coding</h3>
      <p>DCT/DWT/FFT, scalar/vector/group-wise quantization, JPEG-style pipelines, tensor-train cores and learned latent models.</p>
    </a>
    <a class="card" href="{{ '/implementations.html' | relative_url }}#graphics-3d-mesh-texture-and-animation">
      <span class="tag">Visual &amp; spatial</span>
      <h3>3D, video, audio &amp; radio</h3>
      <p>Morton ordering, splat LOD, meshlets, textures, temporal conditioning, audio RVQ, FT8 LDPC and fountain coding.</p>
    </a>
    <a class="card" href="{{ '/contributing.html' | relative_url }}">
      <span class="tag">Port DCP</span>
      <h3>Bring your language</h3>
      <p>Use the engineering guide and primitive template to implement, test and link a new DCP implementation.</p>
    </a>
  </div>
</section>

<section class="section">
  <div class="eyebrow">Zero to prototype</div>
  <h2>From one catalogue row to a working primitive</h2>
  <div class="steps">
    <div class="step">
      <h3>Pick a row</h3>
      <p>Find a <strong>Planned</strong>, <strong>Partial</strong> or <strong>Reference</strong> row in the catalogue. Start with the smallest useful behavior.</p>
    </div>
    <div class="step">
      <h3>Write the spec</h3>
      <p>Fill in the primitive spec template: wire format, hints, constants, edge cases and test vectors.</p>
    </div>
    <div class="step">
      <h3>Implement &amp; test</h3>
      <p>Keep the codec streaming, validate inputs, reuse shared helpers and add tight roundtrip and malformed-input tests.</p>
    </div>
    <div class="step">
      <h3>Wire an example &amp; share</h3>
      <p>Compose it with another primitive, run the full gate, update docs and open a PR. Bring notes back to the catalogue.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="eyebrow">What makes DCP different</div>
  <h2>Primitives you can reason about.</h2>
  <div class="cards">
    <a class="card" href="{{ '/develop.html' | relative_url }}">
      <h3>Streaming by default</h3>
      <p>Bit-level contracts, documented byte order and padding, and no hidden whole-buffer assumptions.</p>
    </a>
    <a class="card" href="{{ '/develop.html' | relative_url }}#hints">
      <h3>Hints with meaning</h3>
      <p>Length, shared dictionary, progressive layer, seekable chunk and protocol hints — each immutable, validated and documented.</p>
    </a>
    <a class="card" href="{{ '/develop.html' | relative_url }}#compose">
      <h3>Composable by construction</h3>
      <p>Invertible transforms, chained codecs and self-describing transform graphs let small pieces solve big problems.</p>
    </a>
    <a class="card" href="{{ '/develop.html' | relative_url }}#8-testing-strategy">
      <h3>Tested &amp; teachable</h3>
      <p>Known-answer vectors, tight tolerances, cross-feature examples and a definition of done that keeps quality high.</p>
    </a>
  </div>
</section>

<section class="section">
  <div class="eyebrow">Reference implementations</div>
  <h2>Try Java, Rust, Python, Ruby, Go, JavaScript/TypeScript, C# or C today</h2>
  <div class="quickstart">
    <h3>Java</h3>
    <p>The Java reference implementation ships the library, tools and examples with Javadoc and runnable showcases. Add it to a project and start composing:</p>
    <pre><code>implementation("org.dcp:dcp-java:3.0.0")</code></pre>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-Java">Explore the Java implementation</a>
      <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-Java/">Read the Java docs</a>
      <a class="button secondary" href="https://github.com/DataCompressionPrimitives/DCP-Java#use-from-another-project">Install dcp-java</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>Rust</h3>
    <p>The Rust implementation mirrors the same primitive surface and wire formats, with a workspace of runnable examples and public-fixture tests. Add the crate:</p>
    <pre><code>[dependencies]
dcp-rust = "0.2"</code></pre>
    <p style="margin-top:1rem">Import paths use the library name <code>dcp</code>, for example <code>dcp::entities::codes::HuffmanCodec</code>.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-Rust">Explore the Rust implementation</a>
      <a class="button secondary" href="https://docs.rs/dcp-rust">Read the Rust docs</a>
      <a class="button secondary" href="https://crates.io/crates/dcp-rust">Install dcp-rust</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>Python</h3>
    <p>The Python implementation mirrors the same primitive surface, wire formats and fixture-backed examples with an idiomatic, strictly typed API. Install it with:</p>
    <pre><code>pip install dcp-python</code></pre>
    <p style="margin-top:1rem">Import package <code>dcp</code>, for example <code>from dcp.entities.codes import HuffmanCodec</code>.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-Python">Explore the Python implementation</a>
      <a class="button secondary" href="https://pypi.org/project/dcp-python/">Read the Python docs</a>
      <a class="button secondary" href="https://pypi.org/project/dcp-python/">Install dcp-python</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>Ruby</h3>
    <p>The Ruby implementation (Ruby 3.1+) mirrors the same primitive surface, wire formats and fixture-backed examples. Install the gem with:</p>
    <pre><code>gem install dcp-ruby</code></pre>
    <p style="margin-top:1rem">Then <code>require "dcp"</code> and use module <code>DCP</code>, for example <code>DCP::HuffmanCodec</code>.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-Ruby">Explore the Ruby implementation</a>
      <a class="button secondary" href="https://rubygems.org/gems/dcp-ruby">Read the Ruby docs</a>
      <a class="button secondary" href="https://rubygems.org/gems/dcp-ruby">Install dcp-ruby</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>Go</h3>
    <p>The Go implementation (Go 1.22+) mirrors the same primitive surface, wire formats and fixture-backed examples in focused packages under <code>dcp/</code>. Install it with:</p>
    <pre><code>go get github.com/DataCompressionPrimitives/dcp-go/dcp</code></pre>
    <p style="margin-top:1rem">Import the library package as <code>dcp</code> and domain packages such as <code>dcp/codec</code>; see <code>pkg.go.dev</code> for full API docs.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-Go">Explore the Go implementation</a>
      <a class="button secondary" href="https://pkg.go.dev/github.com/DataCompressionPrimitives/dcp-go/dcp">Read the Go docs</a>
      <a class="button secondary" href="https://github.com/DataCompressionPrimitives/DCP-Go#installation">Install dcp-go</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>JavaScript/TypeScript</h3>
    <p>The JavaScript/TypeScript implementation (MIT) mirrors the same primitive surface, wire formats and fixture-backed examples across ES5 browsers, Node 18+, Bun and Deno. Install it from GitHub Packages (configure the registry token in <code>.npmrc</code> as shown in the <a href="https://datacompressionprimitives.github.io/DCP-JS/install.html">install guide</a>):</p>
    <pre><code>npm install @DataCompressionPrimitives/dcp-js</code></pre>
    <p style="margin-top:1rem">Import ESM or CommonJS from <code>@DataCompressionPrimitives/dcp-js</code>, for example <code>import { HuffmanCodec } from "@DataCompressionPrimitives/dcp-js"</code>. Older browsers can load the ES5 UMD bundle at <code>https://datacompressionprimitives.github.io/DCP-JS/umd/dcp.js</code>.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-JS">Explore the JavaScript/TypeScript implementation</a>
      <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-JS/">Read the JavaScript/TypeScript docs</a>
      <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-JS/install.html">Install dcp-js</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>C#</h3>
    <p>The C# implementation (MIT, C# 7.3) targets .NET Standard 2.0 and .NET 8 for .NET Framework 4.6.1+, .NET Core/.NET 5+, Mono, Unity, Xamarin and modern .NET. It mirrors the same primitive surface with XML documentation, tests, examples and DocFX API docs. Install it from GitHub Packages (configure a NuGet source with a token that has <code>read:packages</code>; see the <a href="https://github.com/DataCompressionPrimitives/DCP-CSharp#use-from-another-project">install guide</a>):</p>
    <pre><code>dotnet add package Dcp</code></pre>
    <p style="margin-top:1rem">Use namespaces such as <code>Dcp.Codecs</code>, <code>Dcp.Primitives</code>, <code>Dcp.IO</code> and <code>Dcp.Entropy</code>. The package also ships GitHub Release packages and symbols.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-CSharp">Explore the C# implementation</a>
      <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-CSharp/">Read the C# docs</a>
      <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-CSharp/api/index.html">Read the C# API docs</a>
      <a class="button secondary" href="https://github.com/DataCompressionPrimitives/DCP-CSharp#use-from-another-project">Install Dcp</a>
    </p>
  </div>
  <div class="quickstart">
    <h3>C</h3>
    <p>The C implementation (MIT, ISO C89) is a portable static library for Linux, macOS, Windows and DOS with strict C89 checks, fixtures, fuzzing, examples and generated API documentation. Configure and install it with:</p>
    <pre><code>cmake -S DCP-C -B build -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX=/your/prefix
cmake --build build --target install</code></pre>
    <p style="margin-top:1rem">Include <code>dcp/dcp.h</code> and link <code>libdcp.a</code> on Unix or <code>DCP.LIB</code> on Windows/DOS. Prebuilt archives cover Linux, macOS, Windows and DOS; a plain <code>make</code> build is also available.</p>
    <p style="margin-top:1rem">
      <a class="button" href="https://github.com/DataCompressionPrimitives/DCP-C">Explore the C implementation</a>
      <a class="button secondary" href="https://datacompressionprimitives.github.io/DCP-C/">Read the C docs</a>
      <a class="button secondary" href="https://github.com/DataCompressionPrimitives/DCP-C#consuming-the-library">Install DCP-C</a>
    </p>
  </div>
</section>

<section class="section">
  <div class="eyebrow">Start a first contribution</div>
  <h2>High-leverage gaps waiting for prototypes</h2>
  <p>Not sure where to jump in? These are bounded, useful projects from the roadmap.</p>
  <div class="chips">
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">DEFLATE / zlib / gzip</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">LZ4 block &amp; frame</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">Full Zstandard blocks</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">Suffix-tree BWT</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">Reed-Solomon / BCH</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">Graph adjacency codec</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">Conformance vectors</a>
    <a class="chip" href="{{ '/roadmap.html' | relative_url }}">Full image/audio/video adapters</a>
  </div>
</section>
