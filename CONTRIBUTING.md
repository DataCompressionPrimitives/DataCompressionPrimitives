---
layout: default
title: Contributing
description: Ways to contribute, implementation checklist and pull request flow.
permalink: /contributing.html

---

# Contributing to Data Compression Primitives

DCP grows best when contributors can pick a small, well-defined primitive, implement it in
their language, prove it with tests and wire it into examples. You do not need to implement
a whole standard or a whole library to make a useful contribution.

## Ways to Contribute

- **Implement a primitive** from [Primitive Catalogue](IMPLEMENTATIONS.md), especially a
  `Planned` or `Partial` row.
- **Port the DCP surface** to a new language and add it to [Languages](LANGUAGES.md).
- **Add conformance vectors** and cross-language test cases for existing primitives.
- **Build an example** that composes primitives end-to-end (see the existing showcases in
  the [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java),
  [Rust Implementation](https://github.com/DataCompressionPrimitives/DCP-Rust),
  [Python Implementation](https://github.com/DataCompressionPrimitives/DCP-Python),
  [Ruby Implementation](https://github.com/DataCompressionPrimitives/DCP-Ruby),
  [Go Implementation](https://github.com/DataCompressionPrimitives/DCP-Go) and
  [JavaScript/TypeScript Implementation](https://github.com/DataCompressionPrimitives/DCP-JS),
  [C# Implementation](https://github.com/DataCompressionPrimitives/DCP-CSharp) and
  [C Implementation](https://github.com/DataCompressionPrimitives/DCP-C)).
- **Improve the docs**: clarify a wire format, add a worked example, or document an edge
  case discovered while prototyping.

## Before You Code

1. Pick a row in [Primitive Catalogue](IMPLEMENTATIONS.md) or propose a new row with a short
   description of the primitive and why a full implementation needs it.
2. Read the relevant contracts in [Engineering Guide](DEVELOP.md): streaming bit I/O, bit order,
   codec interface, hints, constants, validation, immutability and tests.
3. Fill out [Primitive Specification Template](PRIMITIVE_SPEC_TEMPLATE.md) for anything with a new
   wire format, hint type or non-obvious algorithm. Keep the spec in the issue/PR while
   iterating; the accepted version belongs in the language repository docs.
4. Decide what can be composed from existing primitives before writing a new codec. A small
   transform plus an existing terminal codec is often the right design.

## Implementation Checklist

- [ ] Public, idiomatic API in the language's modules; no legacy byte-array-only codec API.
- [ ] Streaming encode/decode contract with immutable hints where out-of-band context is
      needed. Length hints are 64-bit, never 32-bit-only.
- [ ] Shared bit/byte widths come from the common constants module; algorithm/protocol
      constants are named in the owning class. No unexplained magic numbers.
- [ ] Inputs validated; malformed headers, truncation, bad indices and mismatched hints fail
      clearly. No partial/corrupt success paths.
- [ ] Deterministic output across platforms; no unseeded randomness or iteration-order
      dependence.
- [ ] API docs explain purpose, hint/wire behavior, errors and thread-safety/immutability.
- [ ] Focused tests: roundtrip, boundaries, malformed input, tight numeric assertions,
      known-answer vectors where standards exist, hint/prefix behavior and an example when the
      primitive is cross-cutting.
- [ ] The repository's full gate passes (format/lint, clean test, coverage, build, docs)
      across the supported runtime/toolchain matrix, including alternate runtimes or browsers.
- [ ] Examples and public fixtures are runnable and fixture-backed tests run in the normal gate.
- [ ] Package registry configuration/authentication, scoped/unscoped names, release tarballs,
      local build/pack/publish and consumer install are documented and smoke-tested.
- [ ] Tag-driven release workflow is idempotent, rebuilds any compiled scripts/tools, publishes
      packages and assets with checksums, and runs on the intended release refs.
- [ ] Documentation site/API reference, examples page, installation guide, quickstart snippets
      and light/dark code-block contrast are verified; no stale version strings or encoding
      artifacts remain.
- [ ] Shared docs are language-neutral: implementation list, status section, quickstart cards,
      footer links, quickstart CTAs and `IMPLEMENTATIONS.md` rows are updated.
- [ ] `IMPLEMENTATIONS.md` (and `LANGUAGES.md` if this is a new implementation) updated.
      Examples and example rows are linked too.
- [ ] Branch/release flow is followed (`develop` -> validated release commit -> `main` ->
      version tag), and protected environment rules allow the intended branches/tags.

## Pull Request Flow

1. Fork the relevant repository (this website/docs repo for catalogue/docs changes,
   or a language repo for code).
2. Keep commits feature-scoped; avoid unrelated refactors in the same change.
3. Include a short summary of the primitive/wire format, what was tested and any deliberate
   approximations or open questions.
4. Link the implementation row(s) and update docs/examples in the same or a companion PR.
5. If you discover a better convention, propose it in the PR and add it to the language's
   `DEVELOP.md` once accepted so the next contributor reuses it.

## Design Discussions

New primitives and standards-grade expansions should start with a concise proposal:
what problem it solves, what existing primitives it composes with, wire/bit layout, hint
and parameter contracts, test vectors and implementation risks. Small prototypes are
welcome as examples before a core API is finalized.

## Code of Conduct and Licensing

Be respectful, constructive and generous with context. By contributing you agree that
your contributions are licensed under the repository's license (Apache License 2.0 for the
DCP repositories unless stated otherwise) and that you have the right to submit them.
