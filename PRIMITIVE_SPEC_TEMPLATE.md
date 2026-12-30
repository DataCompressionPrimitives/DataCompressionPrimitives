---
layout: default
title: Primitive Specification Template
description: A compact outline for proposing a primitive wire format, hints, constants and tests.
permalink: /primitive_spec_template.html

---

# Primitive Specification Template

Copy this outline into an issue or design note when proposing a new primitive or a
standards-grade expansion. Keep it short; delete sections that do not apply. The goal is to
make the wire format, hints, constants, failure behavior and tests reviewable before code
is finalized.

## Name and Purpose

- **Primitive name:**
- **Catalogue row / area:**
- **Problem it solves:**
- **Existing primitives it composes with:**

## Scope

- **In scope:**
- **Out of scope / deliberate approximations:**
- **Standards or references:**

## Parameters, Constants and Hints

- **Explicit parameters** (algorithm/domain config that travels with the object):
- **Hint type and fields** (out-of-band context, length/quality/dictionary/seekable/etc.):
- **What the hint controls, ignores and validates:**
- **Null/absent hint behavior:**
- **Shared constants vs class-local constants:**
- **Validation limits and boundary values:**

## Wire Format

For codecs and framed primitives, document:

- **Header/magic/version:**
- **Bit order, byte order and alignment/padding:**
- **Field layout and sizes (including 64-bit length fields):**
- **How lengths, counts and ranks are encoded/validated:**
- **Trailing bits, padding and truncation behavior:**
- **Prefix/progressive behavior and unread trailing data:**
- **Malformed-input rejection rules:**

## Algorithm Notes

- **Encode path (streaming vs two-pass/buffering):**
- **Decode path and memory behavior:**
- **Determinism / tie-breaking / rounding:**
- **Immutability and thread-safety:**
- **Error bounds or recovery guarantees:**

## Tests and Vectors

- [ ] Roundtrip and determinism
- [ ] Empty, single-element and boundary values
- [ ] Malformed/truncated/corrupted input
- [ ] Hint boundaries and prefix/quality-layer behavior
- [ ] Tight numeric assertions or exact recovery checks
- [ ] Known-answer vector(s) from a public standard/table (with source)
- [ ] A second independent or fixed-pattern vector where applicable
- [ ] Cross-feature example wiring the primitive with others, if useful
- [ ] Performance/large-data coverage where relevant

## Example

Show a minimal call sequence or byte-level example (input, parameters/hint, encoded bytes,
decoded output). Update the language README/examples guide and `IMPLEMENTATIONS.md` row
when implemented.
