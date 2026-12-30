---
layout: default
title: Roadmap and First Contributions
description: High-value prototypes and workstreams that move DCP toward a complete implementation.
permalink: /roadmap.html

---

# DCP Roadmap and First Contributions

The roadmap is the gap between the current reference surface and a standards-complete,
multi-language implementation. See [Primitive Catalogue](IMPLEMENTATIONS.md) for the full
status table and [Contributing Guide](CONTRIBUTING.md) for the contribution checklist.

## Start Here: Small, High-Value Contributions

These are concrete, bounded places to begin prototyping:

| Project | Why it helps | Suggested first deliverable |
|---|---|---|
| DEFLATE / zlib / gzip codec | Almost every data system needs it; currently a documented gap | Stored + fixed Huffman block roundtrip and known vectors; dynamic Huffman next |
| LZ4 block/frame codec | Fast dictionary codec missing from the reference surface | Block compressor/decompressor with golden vectors and malformed-input tests |
| Full Zstandard compressed blocks | Reference currently covers raw/RLE block subset | Literal/match block decoder + frame checksums + test vectors |
| Full Snappy framed format | Reference demonstrates shared LZ77 matching | Framed stream compression/decompression + CRC validation |
| Suffix-tree BWT | Reference covers regular BWT only | Suffix-tree construction/index with regular-BWT parity test |
| General error-correction primitives | FT8 LDPC and LT fountain exist; general FEC is missing | Reed-Solomon encode/decode with published test vectors |
| Graph adjacency codec | A graph pipeline is shown only as an example | CSR codec with Morton/delta-varint stages and immutable hints |
| Conformance vectors | Cross-language parity needs shared goldens | JSON/hex vectors for integer codes, CRC, LZ, entropy codecs and hints |
| Full image/audio/video adapters | Domain primitives exist; full formats do not | Pick one bounded format/mode (for example PNG filters + full deflate) |

## Workstreams

### 1. Core Codec Completeness

- Full DEFLATE/zlib/gzip and LZ4.
- Full compressed blocks for Zstandard, Brotli and Snappy, including checksums and framing.
- Suffix-tree BWT and index serialization.
- Parquet-style columnar encodings: RLE/bit-packing hybrid, `DELTA_BINARY_PACKED`,
  `DELTA_LENGTH_BYTE_ARRAY`, `DELTA_BYTE_ARRAY`, dictionary pages.

### 2. Error Correction and Radio Protocols

- General Reed-Solomon and BCH codecs with erasure support.
- General LDPC construction/decoding beyond FT8/FT4.
- Standards-compatible Raptor/RaptorQ fountain coding (the reference has systematic
  LT-style XOR fountain coding).
- More digital-mode framing primitives and published protocol vectors.

### 3. Graphics, Video and Audio Formats

- Promote reusable graph, splat and mesh codecs from examples into core APIs.
- Full image codecs/containers: complete PNG modes, JPEG progressive/arithmetic, JPEG 2000,
  WebP/AVIF adapters.
- Full audio codecs: MP3/AAC/Opus/FLAC and container integration.
- Full video containers/codecs: ISOBMFF mux/demux and H.264/HEVC/VVC/AV1 bitstreams.
- Keep the existing educational examples as readable teaching pipelines and label their
  scope clearly.

### 4. Cross-Language Parity

- Add language implementations and link them in [Languages](LANGUAGES.md).
- Publish shared golden vectors and bit-exact comparison harnesses.
- Track parity per primitive (API, wire format, hint behavior, errors, tests).
- Document language-specific deviations in the language repository's `DEVELOP.md`.

### 5. Documentation and Community

 - Keep the [Data Compression Primitives website](https://datacompressionprimitives.github.io/) in sync with this
  repository.
- Add worked byte-level examples to primitive docs.
- Maintain a "good first primitive" list and link active prototypes from issues/PRs.
- Record accepted conventions in `DEVELOP.md` so the next contributor can reuse them.

## How to Claim Work

Open an issue or draft PR naming the catalogue row and your intended scope. Small
prototypes are welcome; make the wire format, test vectors and deliberate limitations
explicit so the work can be reviewed and merged incrementally.
