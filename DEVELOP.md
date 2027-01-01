---
layout: default
title: Engineering Guide
description: Language-agnostic architecture, codec and hint contracts, constants, tests and definition of done.
permalink: /develop.html

---

# Developing a Data Compression Primitives Implementation

This guide is language-agnostic. It describes the architecture, contracts and engineering
process expected of any DCP implementation, using the [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java),
[Rust Implementation](https://github.com/DataCompressionPrimitives/DCP-Rust),
[Python Implementation](https://github.com/DataCompressionPrimitives/DCP-Python),
[Ruby Implementation](https://github.com/DataCompressionPrimitives/DCP-Ruby),
[Go Implementation](https://github.com/DataCompressionPrimitives/DCP-Go),
[JavaScript/TypeScript Implementation](https://github.com/DataCompressionPrimitives/DCP-JS),
[C# Implementation](https://github.com/DataCompressionPrimitives/DCP-CSharp) and
[C Implementation](https://github.com/DataCompressionPrimitives/DCP-C) as proofs of the model.
The primitive checklist lives in [Primitive Catalogue](IMPLEMENTATIONS.md).

## 1. Scope and Principles

DCP is a catalogue of composable compression primitives, not a single codec. Every
primitive should be understandable in isolation and usable in combination with others.

- **Streaming first.** Primitives read from a bit-input stream and write to a bit-output
  stream. Avoid materializing the whole payload unless an algorithm genuinely needs two
  passes; mark those codecs explicitly as buffering.
- **Small and composable.** Prefer a transform plus a simple terminal codec over a large
  special-purpose codec. Compose through invertible transforms, chained codecs and
  transform graphs.
- **Readable over clever.** Implementations should be easy to study, modify and port.
  Clear validation and named constants matter more than micro-optimizations.
- **Deterministic.** A given input, parameters and hint must produce the same bits on
  every supported platform and release. Do not depend on hash-map iteration order,
  locale, wall clock or unseeded randomness.
- **Bit-exact boundaries.** Codec output is a bit stream. Document bit order, padding,
  byte order for multi-byte fields, alignment requirements and trailing-bit behavior.
- **No legacy convenience methods as the primary API.** The streaming codec contract is
  the API. Byte-array helpers belong outside codecs or in examples/tests.
- **Additive evolution.** Prefer adding new methods, hint types and codecs over breaking
  existing public contracts. When semantics must change, update the contract tests and
  record the rule in this guide.

## 2. Reference Architecture

A full implementation is organized into layers with dependencies pointing downward:

1. **Bit I/O layer** - input/output bit streams, byte-array and channel backends, bit
   metrics, bit buffers, stream codecs and support helpers.
2. **Primitive layer** - fixed-width and variable-length integers, big numbers, arrays,
   symbols, object serialization and iterators.
3. **Codec layer** - byte-stream codecs (statistical, contextual, dictionary, columnar),
   integrity helpers and sharing-dictionary framing.
4. **Composition layer** - invertible bit-stream transforms, chained codecs, transform
   graphs, seekable chunks and progressive hints.
5. **Signal and lossy layer** - transforms, quantizers, samplers, learned latent coding
   and tensor primitives.
6. **Domain layers** - specialized time-series/motion/event primitives, 3D graphics,
   video, audio and radio/protocol primitives.
7. **Examples and conformance layer** - runnable examples, public fixtures, known-answer
   vectors, performance coverage and documentation.

The layer names are conceptual; each language chooses idiomatic packages/modules. Keep
dependencies acyclic and keep domain primitives from reaching upward into examples or
application code.

### Package / module map (conceptual)

| Area | Contents |
|---|---|
| `io` | bit input/output streams, stream backends, metrics |
| `bit` | `Bit`, `BitBuffer`, stream contract, codec support, progressive hints, seekable chunks, buffering marker |
| `primitives` | fixed/variable integers, big numbers, varints |
| `array`, `object`, `symbol`, `iterator` | structured primitives, tries, symbol codecs, iterators |
| `codes` | byte-stream codecs, dictionary/shared-dictionary framing, columnar encodings |
| `transform` | invertible stages, chained codecs, transform-graph framing |
| `integrity` | configurable CRC and SHA-256 |
| `succinct` | rank/select, wavelet trees, compressed-domain query helpers |
| `signal`, `lossy`, `entropy` | transforms, quantizers, samplers, latent models |
| `specialized` | time-series, motion, filters, chunking, event cameras |
| `graphics`, `video`, `audio`, `radio` | domain primitives |
| `util` | small shared helpers (fixed-width bits, ZigZag, deterministic mixing) |
| `examples` | runnable showcases and their tests/fixtures |
| `tools` | documentation/site tooling |

Placement rules:

- Anything that encodes or decodes a byte/bit sequence through the bit-stream codec
  contract belongs in the codec layer. Explicit architectural exceptions are transforms,
  containers/hints and composition wrappers.
- Framed writing (length prefixes, headers, multi-value fixed-width packing, little-endian
  byte helpers) belongs in shared codec-support code or in the codec that owns the frame.
- Low-level bit utilities only operate on a single fixed-width field. They do not own
  arrays, length prefixes or block headers.
- Prefer composing existing helpers over adding a parallel helper. If a helper is needed
  in two places, promote it to the shared layer and update both callers.

## 3. Bit Streams and Bit Order

- Bit streams expose bit operations (`readBit`/`writeBit`), byte operations
  (`readByte`/`writeByte`, bulk variants) and a flush for trailing partial bits. Output
  streams are closeable; closing flushes trailing bits.
- Fields are written MSB-first in stream order unless a codec's format explicitly says
  otherwise. Byte-oriented formats must document endianness. Shared little-endian helpers
  belong in the codec-support layer.
- Bit-oriented protocol fields (FT8/FT4, APRS, packed headers) use MSB-first bit order and
  explicit padding rules.
- A codec must not depend on a concrete stream implementation. Tests should run against
  in-memory streams; production code may use buffered channel/file streams.
- Stream metrics track bits/bytes read/written and flushes. Use them to test exact sizes
  and to validate bounds without changing stream behavior.

## 4. Codec Contract and Hints

### 4.1 Core codec contract

The canonical codec interface has two operations:

```text
encodeTo(outputStream, inputStream, hint)
decodeFrom(inputStream, outputStream, hint)
```

- Byte-oriented codecs use a 64-bit byte-length hint: encoding reads exactly the hinted
  number of bytes; decoding produces exactly the hinted number when the frame does not
  carry its own length. Self-describing formats may validate the hint or ignore it when it
  is absent.
- Length hints are 64-bit at codec boundaries. Do not introduce 32-bit hint variants or
  primitive `int` length parameters. Use 64-bit counters internally; validate against the
  language's maximum array size only at array-allocation boundaries.
- Do not add implicit 32-bit length headers. Callers that need length framing provide it
  in their own container or hint.
- Some encoders need two passes and buffer the hinted input (frequency tables, match
  finding, dictionary building). Mark these codecs with a buffering marker so callers can
  budget memory. Decode paths should stream output where possible.
- Codec instances and hints are immutable/stateless and safe for concurrent use unless a
  class explicitly documents otherwise.

### 4.2 Hint decision guide

Use an immutable hint object when a decoder needs out-of-band context that the payload
does not carry, or when a caller needs streaming/progressive limits. Keep algorithm
configuration explicit when it belongs to the object being processed rather than to the
wire boundary.

- **Length hints** - every byte codec: input byte count for encoding, decoded byte count
  for decoding when not self-describing.
- **Shared dictionary hints** - defensive dictionary copy, content length and digest.
  `SharedDictionaryHint` carries dictionary plus content length; `dcb`/`dcz` framing
  writes the RFC 9842 header and validates the digest and dictionary prefix.
- **Progressive hints** - logical unit count plus optional max bits and max quality layer.
  Quality layers are contiguous and zero-based. A progressive codec maps layers to its
  own coarse-to-fine units (for example, in semantic audio RVQ layer 0 is the semantic
  token and layer `k` adds scale `k - 1`).
- **Seekable chunk hints** - total length plus chunk size; independent chunks allow random
  access without decoding the whole stream.
- **Token arithmetic hints** - immutable caller-supplied distributions/models.
- **Streaming domain hints** - for example fountain stream parameters (block size,
  original length, symbol count, seed) so the stream header only needs magic, version and
  symbol payloads. Geometry transform stages use a 64-bit unit-count hint.

Hint rules:

- Validate all fields in the hint constructor; accessors return immutable values/defensive
  copies.
- Document exactly what each hint field controls, what is ignored, what happens on null,
  and whether a prefix decoder leaves trailing data unread.
- If a codec consumes only a prefix with a hint, state that later payload data remains in
  the input stream.
- Do not add a hint class just for stylistic consistency. If a parameter travels naturally
  with a frame/object (sample rate, sinusoid count, cluster size, analytic function grid),
  keep it as an explicit method/constructor parameter.

### 4.3 Wire and error conventions

- Self-describing formats start with magic bytes and a version. Reject wrong magic,
  unsupported versions, truncated headers, negative/overflowing lengths and malformed
  ranks or indices with clear errors.
- Fixed-hint codecs must not silently truncate or overrun decoded output. If the hint
  disagrees with an embedded size, fail unless the format explicitly permits validation.
- Prefix/progressive decoders must validate that enough bytes are present for the
  requested prefix and must not consume unrelated trailing fields when documented as
  prefix readers.
- Shared-dictionary formats validate the digest and dictionary prefix before emitting
  content.
- Deterministic seeded randomness uses a shared mixer/PRNG utility; never use platform
  default randomness in codec logic.

## 5. Constants, Literals and Naming

- Shared bit/byte widths and symbol limits belong in the project-wide constants module
  (for example `BITS_IN_A_BYTE`, `BITS_IN_A_SHORT`, `BITS_IN_AN_INT`,
  `BITS_IN_A_LONG`, `MAXIMUM_SYMBOL_VALUE`).
- Protocol- or algorithm-specific values (sample-rate limits, quantization maxima, degree
  thresholds, spatial/matrix dimensions) stay as named `private static final` constants
  in the owning class. Promote them to public constants only when callers need them.
- No unexplained magic numbers in codec logic. Remaining literals should be loop indices,
  mathematical identities (`0.0`, `1.0`, `2.0`), standard matrix/array index layouts and
  fixed published test vectors.
- Prefer descriptive method/class names over comments. Comments explain why or document
  wire/contract semantics; they do not restate code.
- Keep public APIs documented with API docs: purpose, parameters, hint semantics, thrown
  errors, immutability/thread-safety and a small usage sketch for non-obvious primitives.

## 6. Composition and Reuse

- An invertible transform converts a stream forward and exactly restores it on inverse.
  Chained codecs apply transforms in order before a terminal codec and invert them in
  reverse order on decode.
- A transform graph adds a self-describing header (magic, version, node ids, edge indices)
  before the chained payload. Validate that the graph is a single acyclic path and reject
  disconnected graphs, duplicate ids and multiple incoming/outgoing edges.
- A terminal codec is any codec; transforms carry no codec-specific state.
- Memory contracts matter: document whether a composition is constant-memory, allocates
  one stage output, or buffers the whole input.
- Reuse existing helpers before writing another one: deterministic mixing, example
  metrics, test assertion helpers, varint helpers, little-endian helpers and shared
  Golomb writers. Remove or delegate duplicate helpers during review.

## 7. Domain Primitive Expectations

The full catalogue in [Primitive Catalogue](IMPLEMENTATIONS.md) is normative for scope.
Highlights of what each domain is expected to provide:

- **Integers** - encode/decode in both directions, size-in-bits helpers, parameter
  validation, overflow-safe bounds for all value ranges including 64-bit maxima.
- **Symbols/objects/arrays** - deterministic ordering, clear SerDe framing, immutable
  views, and explicit length/index validation.
- **Entropy codecs** - deterministic tie-breaking, explicit table serialization,
  empty/single-symbol behavior, exact decoded-length handling and truncated-input errors.
- **Dictionary/shared-dictionary codecs** - dictionary digest validation, dictionary
  prefix verification, header/version checks and content-length checks.
- **Lossy/quantized primitives** - immutable quantized/result objects, documented
  quantization grids/formats, error bounds where promised, deterministic codebook
  ordering, and explicit handling of zero/empty/degenerate inputs.
- **Transform/graphics/video/audio/radio primitives** - immutable results, named
  parameters, documented intentional approximations (for example parent rotation = first
  child in splat LOD), deterministic rounding/clamping, and stream framing where the
  primitive is a codec.
- **Error correction and fountain coding** - systematic prefixes, rank/peeling behavior,
  inconsistent-symbol detection, original-length trimming and exact recovery tests.

## 8. Testing Strategy

Tests are part of the primitive definition, not an afterthought. Name test classes/files
after the component or functional area they cover (for example `FactorizedRvqTest`,
`Ft8LdpcTest`), not after delivery phases or milestones. Place domain tests beside their
domain.

Every new primitive should cover:

- **Roundtrip and determinism** - repeat encode/decode with the same inputs and assert
  bit-identical output.
- **Boundaries** - empty input, single element, all-byte values, maximum representable
  values, zero/negative/invalid dimensions, parameter limits and overflow boundaries.
- **Malformed input** - bad magic/version, truncated headers/streams, invalid indices,
  mismatched hints, inconsistent symbols and checksum/digest mismatches.
- **Exact framing sizes** - hint length behavior, header counts, prefix/trailing data and
  stream metrics.
- **Tight numeric assertions** - exact equality where construction is exact (for example
  splat residual reconstruction max absolute error `0.0`), and explicit tolerances only
  where lossy math requires them.
- **Known-answer vectors** - fixed vectors from published standards or tables where one
  exists; keep a second independent fixed pattern to avoid circular validation. For
  example, FT8 uses the published payload `000000204def1a8a1988`, which fixes CRC `0xB2E`
  and LDPC parity bytes `A8 24 6F 0F 03 A5 BE 9A 42 94 C0`; keep a separate parity
  vector too.
- **Hint semantics** - quality-layer truncation, prefix reconstruction, prefix stream
  reading and ignored/unread fields; test null-hint and malformed-hint behavior if the
  API distinguishes them.
- **Algorithm properties** - hand-computed tiny examples (for example a three-core
  tensor-train chain), seeded erasure recovery and duplicate/inconsistent symbol tests
  for fountain decoders, monotonic rank/energy bounds where claimed.
- **Composition/showcase tests** - at least one example per domain that wires primitives
  together end-to-end (splat LOD + fountain symbols, progressive audio RVQ hints,
  shared-dictionary residual frames, event-camera Morton + quadtree, tensor-train point
  queries).
- **Performance coverage** - large-data roundtrips with timing limits for core codecs and
  performance-sensitive primitives.

Test helpers may be shared (exception assertions, codec roundtrip helpers, metrics), but
keep distinct assertion semantics explicit (illegal argument vs illegal state vs bounds).
When a test exposes a better design, change the primitive, add the tight test, update
affected contract tests and record the convention in this guide.

## 9. Examples and Public Fixtures

- Provide runnable examples with both a main entry point and tests. Examples should use
  real or realistic data, not only tiny synthetic units, and should print a compact
  summary of sizes/errors/recovery.
- Public fixtures live under the test resources of the examples source set with
  attribution/source notes and license-compatible provenance. Keep fixtures small.
- Examples must exercise the library as a consumer would: compose primitives, show
  parameterization/hints where relevant, and assert exact or bounded recovery.
- Update the examples guide/inventory and the status table whenever examples or
  primitives are added.

## 10. Repository Layout for a Language Implementation

A practical layout (names may be localized):

```text
src/main/<language>/...        library primitives and codecs
src/test/<language>/...        unit and performance tests
examples/...                   runnable examples, example tests and public fixtures
tools/...                      documentation/site generation tools
README.md                      overview, usage and links
DEVELOP.md                     this engineering guide (adapted)
IMPLEMENTATIONS.md             filled status/links for this language
LANGUAGES.md                   language entry and repository link
```

Keep the main library free of example/test dependencies. Keep examples compiled and tested
in the normal test/build gate. Document any platform/toolchain requirements (for example, the Java
Implementation targets Java 8 bytecode with newer JDKs for build tooling; the Rust
Implementation declares a Rust 1.70 MSRV; the Python Implementation supports Python 3.10+; the
Ruby Implementation supports Ruby 3.1+; the Go Implementation supports Go 1.22+; the JavaScript/TypeScript Implementation targets ES5 browsers and Node 18+, Bun and Deno; the C# Implementation targets .NET Standard 2.0 and .NET 8 with C# 7.3 source compatibility; the C Implementation targets ISO C89 with Linux, macOS, Windows and 16-bit DOS builds).

## 11. Iterative Process and Definition of Done

Primitive design is iterative. Start with the smallest explicit API that makes the
primitive testable; refine when tests or real use expose a better shape; codify the
accepted pattern here so later code reuses it instead of growing a parallel convention.

A working loop:

1. Design the primitive, constants, hint semantics and wire representation.
2. Implement with validation and API docs.
3. Add focused tests: happy path, boundaries, malformed inputs, known-answer vectors and
   hint/composition behavior.
4. Run the full gate (format/lint, clean test, build, documentation site).
5. Update examples, README/IMPLEMENTATIONS/DEVELOP when scope or conventions change.
6. Commit in feature-scoped groups; record any new convention before it spreads.

Definition of done for primitive work:

- implementation, constants and API docs are updated;
- focused tests cover success and failure boundaries, with tight assertions and known
  vectors where standards exist;
- the full repository gate passes;
- examples and status docs are refreshed;
- the accepted convention is recorded in `DEVELOP.md` (or the language-specific
  equivalent) so the next contributor can reuse it.

When a pattern is established, stick to it: shared mixing, metrics, assertion helpers,
varint handling and little-endian packing belong in shared utilities rather than copies.

## 12. Versioning and Release

- Use semantic versioning for the public API. Breaking public API or wire-contract
  changes require a major version; backward-compatible primitives/examples bump minor;
  fixes and documentation bump patch.
- Release notation is `v<major>.<minor>.<patch>` with release artifacts, sources and API
  docs published together for every module (library, tools, examples, if present).
- A release must pass the full gate from a clean tree and be reproducible from a tag.
- Keep release checks and documentation publishing automated in CI; tags drive releases
  and documentation deployment where supported.

## 13. Cross-Language Parity Checklist

When adding or completing a primitive in one language, check the others:

- [ ] Primitive/feature exists in `IMPLEMENTATIONS.md` with status and link.
- [ ] Wire/header format, bit order, padding and endianness match across implementations.
- [ ] Length/hint contract matches (64-bit length hints, immutable hint values, null and
      prefix behavior).
- [ ] Error behavior is equivalent for malformed input and boundary cases.
- [ ] Shared conformance vectors pass bit-for-bit.
- [ ] Examples and docs exist in the language repository and are linked from
      `LANGUAGES.md`.
- [ ] The implementation reports its test/build/docs gate status.

## 14. References

- [The Data Compression Book](https://www.amazon.com/Data-Compression-Book-Mark-Nelson/dp/1558514341)
- [Data Compression: The Complete Reference](https://www.amazon.com/Data-Compression-Reference-David-Salomon/dp/1846286026)
- [Understanding Compression: Data Compression for Modern Developers](https://www.amazon.com/Understanding-Compression-Data-Modern-Developers-ebook/dp/B01IE1C9B4)
- [Introduction to Data Compression](https://www.amazon.com/Introduction-to-Compression-Kaufmann-Multimedia-Information/dp/0128094745)
- [Managing Gigabytes](https://www.amazon.com/Managing-Gigabytes-Compressing-Multimedia-Information/dp/1558605703)
- [Data Compression Explained](http://mattmahoney.net/dc/dce.html)
- [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java)
- [Rust Implementation](https://github.com/DataCompressionPrimitives/DCP-Rust)
- [Rust API documentation](https://docs.rs/dcp-rust)
- [Python Implementation](https://github.com/DataCompressionPrimitives/DCP-Python)
- [Python package on PyPI](https://pypi.org/project/dcp-python/)
- [Ruby Implementation](https://github.com/DataCompressionPrimitives/DCP-Ruby)
- [Ruby gem on RubyGems](https://rubygems.org/gems/dcp-ruby)
- [Go Implementation](https://github.com/DataCompressionPrimitives/DCP-Go)
- [Go package documentation](https://pkg.go.dev/github.com/DataCompressionPrimitives/dcp-go/dcp)
- [JavaScript/TypeScript Implementation](https://github.com/DataCompressionPrimitives/DCP-JS)
- [DCP-JS documentation](https://datacompressionprimitives.github.io/DCP-JS/)
- [C# Implementation](https://github.com/DataCompressionPrimitives/DCP-CSharp)
- [DCP-CSharp documentation](https://datacompressionprimitives.github.io/DCP-CSharp/)
- [C Implementation](https://github.com/DataCompressionPrimitives/DCP-C)
- [DCP-C documentation](https://datacompressionprimitives.github.io/DCP-C/)
