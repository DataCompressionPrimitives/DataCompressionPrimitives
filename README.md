---
layout: default
title: Overview
description: DCP overview, philosophy, primitive surface and implementation model.
permalink: /readme.html

---

# Data Compression Primitives

Data Compression Primitives (DCP) is a language-agnostic specification, catalogue and
collection of reference implementations for the building blocks of modern data
compression systems. The goal is to make the fundamental primitives clear, reusable and
available across languages so data systems can be assembled from well-understood parts
instead of another monolithic "everything codec".

## Project Philosophy

Why isn't all the great data compression code in one usable library? DCP aims to provide a
comprehensive, language-agnostic set of primitives so anyone can build robust, efficient
data systems from the ground up. We value readable, modifiable code over raw speed, making
it easy to learn from, use and extend. Small composable primitives are preferred over
one-off shortcuts: a codec should be explainable in terms of its bit stream, its hints,
its validation rules and its tests.

## What a Full Implementation Covers

A complete language implementation should cover the same primitive surface as the Java,
Rust, Python, Ruby and Go reference implementations: the [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java), the
[Rust Implementation](https://github.com/DataCompressionPrimitives/DCP-Rust), the
[Python Implementation](https://github.com/DataCompressionPrimitives/DCP-Python), the
[Ruby Implementation](https://github.com/DataCompressionPrimitives/DCP-Ruby) and the
[Go Implementation](https://github.com/DataCompressionPrimitives/dcp-go):

- **Bit I/O and streaming** - bit-oriented input/output streams, byte-array and channel
  backends, metrics, buffering markers, seekable chunks and framed helpers.
- **Bit and integer primitives** - `Bit`, bit buffers, signed/unsigned fixed-width and
  variable-length integers, Elias/Golomb/Rice/Even-Rodeh/Taboo/Levenshtein/Comma/Escape,
  Start-Stop, base-128 varint and arbitrary-precision integers and decimals.
- **Structured primitives** - dense, indexed and sparse arrays; maps and objects; symbol
  models, symbol tables, tries, Smaz, Varicode, Morse and variable-name codecs; iterators.
- **Entropy and statistical coding** - Shannon-Fano, Tunstall, Huffman, canonical and
  adaptive Huffman, arithmetic, ANS, interleaved ANS, tANS, range coding, delta and
  delta-of-delta coding, Roaring bitmaps and token arithmetic coding.
- **Contextual and dictionary coding** - CABAC, BWT, ACB, DMC, CTW, PPM, RLE, MTF, BPE,
  N-gram, LZ77-style and LZW dictionary coding, Snappy, Brotli, Zstandard, FSST, ALP and
  RFC 9842 shared-dictionary `dcb`/`dcz` framing.
- **Columnar and analytical encodings** - frame-of-reference bit packing, byte-stream
  split, integer/float compression and delta encodings.
- **Composition, containers and integrity** - invertible bit-stream transforms, chained
  transforms plus a terminal codec, self-describing transform graphs, progressive and
  seekable hints, configurable CRC and SHA-256.
- **Succinct structures and compressed-domain queries** - rank/select bit vectors,
  wavelet trees and query helpers over compressed data.
- **Signal, lossy, learned and quantized primitives** - FFT, DCT, MDCT, DST/DWT lifting
  variants, Hadamard transforms, scalar/vector/group-wise quantization, orthogonal
  error-bounded float compression, sketching, latent residual coding, tensor-train/MPS
  packing and point queries.
- **Specialized primitives** - time-series XOR/delta coding, motion prediction, intra
  prediction, loop filtering, quadtrees, rolling hashes, content-defined chunking,
  keyframe decimation, symplectic integration and sparse event-camera coding.
- **Graphics, 3D, video, audio and radio** - Morton ordering, quaternion and octahedral
  normal packing, Gaussian-splat LOD, meshlet pages, texture/mip/pose helpers, temporal
  conditioning, film-grain side channels, audio RVQ, sinusoidal vocoding, APRS Base-91,
  FT8/FT4 CRC and LDPC(174,91), and LT/Raptor-style XOR fountain coding.
- **Examples and conformance** - runnable end-to-end examples, public fixtures,
  cross-feature showcases, known-answer vectors and performance coverage.

The complete, continuously updated checklist lives in [Primitive Catalogue](IMPLEMENTATIONS.md).
That file also tracks standards-grade work that is still planned or only partially
covered.

**Start here**

- [Engineering guide](DEVELOP.md) - how a DCP implementation is structured and tested.
- [Primitive catalogue](IMPLEMENTATIONS.md) - what exists, what is partial and what to build next.
- [Roadmap and first contributions](ROADMAP.md) - small prototypes that move the project forward.
- [Contributing](CONTRIBUTING.md) - pick a primitive, follow the checklist, send a PR.
- [Primitive specification template](PRIMITIVE_SPEC_TEMPLATE.md) - propose a new wire format or hint.
- [Language implementations](LANGUAGES.md) - current implementations and how to add one.

## Implementation Model

DCP implementations expose streaming codecs over bit streams rather than forcing whole
payloads into memory:

- A codec encodes from a bit-input stream to a bit-output stream and decodes the reverse
  way. Byte-oriented codecs use a 64-bit byte-length hint; self-describing formats may
  carry their own lengths.
- A hint is an immutable value object carrying out-of-band context (length, shared
  dictionary, progressive quality layer, seekable chunk size, token distributions, etc.).
  Hints are validated at construction and documented on the wire, on prefixes and for
  null input.
- Transform stages are invertible bit-stream transforms composed ahead of a terminal
  codec. Transform graphs add a small self-describing header to a chain of named stages.
- Codecs and hints are stateless/thread-safe unless explicitly documented otherwise.
  Invalid dimensions, truncated streams, malformed headers and mismatched hints fail
  clearly rather than returning partial or corrupt data.
- Fixed constants shared across the project live in a common constants module; protocol
  and algorithm limits stay as named constants in the owning primitive. Unexplained magic
  numbers are avoided.

See [Engineering Guide](DEVELOP.md) for the detailed language-agnostic engineering guide,
including hint contracts, bit ordering, validation, tests, documentation and the
definition of done for new primitives.

## Status and Implementations

- [Languages](LANGUAGES.md) lists language implementations and links to their
  repositories.
- [Primitive Catalogue](IMPLEMENTATIONS.md) is the master primitive checklist with links to
  and status of the Java, Rust, Python, Ruby and Go reference implementations.
- [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java) is the JVM reference
  implementation and includes runnable examples, public fixtures, Javadoc and a generated
  documentation site.
- [Rust Implementation](https://github.com/DataCompressionPrimitives/DCP-Rust) is the Rust parity
  implementation, published as the [`dcp-rust` crate](https://crates.io/crates/dcp-rust)
  (library name `dcp`, MIT license), with runnable examples, public fixtures and
  [Rust API documentation](https://docs.rs/dcp-rust).
- [Python Implementation](https://github.com/DataCompressionPrimitives/DCP-Python) is the Python parity
  implementation, published as the [`dcp-python` package](https://pypi.org/project/dcp-python/)
  (import package `dcp`, MIT license), with runnable examples, public fixtures and a
  full test suite.
- [Ruby Implementation](https://github.com/DataCompressionPrimitives/DCP-Ruby) is the Ruby parity
  implementation (Ruby 3.1+, MIT), published as the [`dcp-ruby` gem](https://rubygems.org/gems/dcp-ruby)
  with require path `dcp` and module `DCP`, runnable examples and fixture-backed tests.
- [Go Implementation](https://github.com/DataCompressionPrimitives/dcp-go) is the Go parity implementation
  (Go 1.22+, MIT), module `github.com/DataCompressionPrimitives/dcp-go` with library package `dcp` in
  `dcp/`, runnable examples, fixture-backed tests and [pkg.go.dev documentation](https://pkg.go.dev/github.com/DataCompressionPrimitives/dcp-go/dcp).
- The organization website is [Data Compression Primitives website](https://datacompressionprimitives.github.io/).

## Adding an Implementation

1. Fork this repository (or open a pull request adding a language entry) and create a
   language-specific repository.
2. Follow the architecture, streaming contract, hint rules and testing process in
   [Engineering Guide](DEVELOP.md).
3. Start with bit I/O, integer primitives and core codecs; then add transforms,
   containers, lossy/graphics/domain primitives and examples in dependency order.
4. Link each implemented row in `IMPLEMENTATIONS.md` and add your repository to
   `LANGUAGES.md`.
5. Include runnable examples, tests, known-answer vectors where standards exist, and a
   clean build/test/docs gate in CI.

Contributions that extend partial items or fill planned items are especially welcome. If
you find a missing primitive that a complete implementation needs, add a row to
`IMPLEMENTATIONS.md` with a short note rather than silently implementing it without a
home in the catalogue.

## Call for Volunteers

We request volunteers to implement the remaining primitives and to port the reference
surface to other languages. If you are interested in implementing these primitives in
another language, create your language-specific implementation and link it back in a pull
request.

## References for Reading

- [The Data Compression Book](https://www.amazon.com/Data-Compression-Book-Mark-Nelson/dp/1558514341)
- [Data Compression: The Complete Reference](https://www.amazon.com/Data-Compression-Reference-David-Salomon/dp/1846286026)
- [Understanding Compression: Data Compression for Modern Developers](https://www.amazon.com/Understanding-Compression-Data-Modern-Developers-ebook/dp/B01IE1C9B4)
- [Introduction to Data Compression](https://www.amazon.com/Introduction-to-Compression-Kaufmann-Multimedia-Information/dp/0128094745)
- [Introduction to Information Theory and Data Compression](https://archive.org/details/introductiontoin0000hank)
- [Managing Gigabytes](https://www.amazon.com/Managing-Gigabytes-Compressing-Multimedia-Information/dp/1558605703)
- [Data Compression Explained](http://mattmahoney.net/dc/dce.html)
- [Wikipedia: Data compression](https://en.wikipedia.org/wiki/Data_compression)

## License

Please see the included [License](LICENSE.md) in this repository.

## Feedback and Contributing

Please file a GitHub issue if you find bugs, missing primitives or unclear documentation.
Pull requests are very welcome.

## Thanks in Advance

Bless you for caring about the environment and making data compression accessible to
most programmers.
