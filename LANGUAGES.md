---
layout: default
title: Languages
description: Language implementations of Data Compression Primitives.
permalink: /languages.html

---

# Languages

## Language Implementations

- [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java) - JVM reference implementation (Apache-2.0).

- [Rust Implementation](https://github.com/DataCompressionPrimitives/DCP-Rust) - Rust reference implementation (MIT), published as the [`dcp-rust` crate](https://crates.io/crates/dcp-rust) with library/import name `dcp`; see the [Rust API documentation](https://docs.rs/dcp-rust).

- [Python Implementation](https://github.com/DataCompressionPrimitives/DCP-Python) - Python reference implementation (MIT), published as the [`dcp-python` package](https://pypi.org/project/dcp-python/) with import package `dcp`; see the [Python package documentation](https://pypi.org/project/dcp-python/).

- [Ruby Implementation](https://github.com/DataCompressionPrimitives/DCP-Ruby) - Ruby reference implementation (MIT, Ruby 3.1+), published as the [`dcp-ruby` gem](https://rubygems.org/gems/dcp-ruby) with require path `dcp` and module `DCP`; see the [Ruby gem documentation](https://rubygems.org/gems/dcp-ruby).

- [Go Implementation](https://github.com/DataCompressionPrimitives/DCP-Go) - Go reference implementation (MIT, Go 1.22+), module `github.com/DataCompressionPrimitives/dcp-go` with library package `dcp` in `dcp/`; see the [Go package documentation](https://pkg.go.dev/github.com/DataCompressionPrimitives/dcp-go/dcp).

- [JavaScript/TypeScript Implementation](https://github.com/DataCompressionPrimitives/DCP-JS) - JavaScript/TypeScript implementation (MIT), compiling to ES5 UMD for older browsers and ESM/CommonJS for Node 18+, Bun, Deno and modern browsers; published on GitHub Packages as `@DataCompressionPrimitives/dcp-js` and as GitHub Release tarballs, with [documentation and TypeDoc API](https://datacompressionprimitives.github.io/DCP-JS/).

- [C# Implementation](https://github.com/DataCompressionPrimitives/DCP-CSharp) - C# implementation (MIT, C# 7.3), multi-targeting `netstandard2.0` and `net8.0` for .NET Framework 4.6.1+, .NET Core/.NET 5+, Mono, Unity, Xamarin and modern .NET; published on GitHub Packages as `Dcp` and as GitHub Release packages, with [documentation and DocFX API](https://datacompressionprimitives.github.io/DCP-CSharp/).

- [C Implementation](https://github.com/DataCompressionPrimitives/DCP-C) - C89 implementation (MIT), portable static library `libdcp.a` / `DCP.LIB` for Linux, macOS, Windows and DOS; strict C89 CI, fixtures, fuzzing, examples, Zig/Swift/CUDA/HIP consumer checks and [documentation](https://datacompressionprimitives.github.io/DCP-C/).

As more implementations are added, they will be listed here. Please fork this repository and create a pull request to add your implementation.