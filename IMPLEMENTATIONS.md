---
layout: default
title: Primitive Catalogue
description: Full implementation checklist with reference links, partial items and standards-grade backlog.
permalink: /implementations.html

---

# Implementation Status and Required Primitive Surface

This document is the language-agnostic checklist for a full Data Compression Primitives
implementation. The [Java Implementation](https://github.com/DataCompressionPrimitives/DCP-Java) is linked
for every available primitive.

**Status legend**

- **Reference** - a working reference implementation exists in the Java Implementation. Some reference
  codecs are intentionally educational/simplified versions of a larger standard; see the
  notes column and the backlog below.
- **Partial** - a reference exists but covers a documented subset of the feature.
- **Planned** - required for a complete implementation but not yet present in the Java
  reference. These are good first contributions.

Rows are feature requirements, not API signatures. A language implementation may choose
idiomatic names, but should preserve the concepts, bit ordering, hint semantics,
validation rules and error behavior described in [Engineering Guide](DEVELOP.md). Links point to
the Java reference on the `main` branch.


## Core Bit I/O and Bit Values

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| BitInputStream (read bits) | Reference | [BitInputStream](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/BitInputStream.java) |  |
| BitOutputStream (write bits) | Reference | [BitOutputStream](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/BitOutputStream.java) |  |
| Bit | Reference | [Bit](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/Bit.java) |  |
| BitBuffer | Reference | [BitBuffer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/BitBuffer.java) |  |
| BitStreamSerializable | Reference | [BitStreamSerializable](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/BitStreamSerializable.java) |  |
| ByteArrayBitInputStream / ByteArrayBitOutputStream | Reference | [ByteArrayBitInputStream](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/impl/ByteArrayBitInputStream.java), [ByteArrayBitOutputStream](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/impl/ByteArrayBitOutputStream.java) | In-memory bit streams |
| ChannelBitInputStream / ChannelBitOutputStream | Reference | [ChannelBitInputStream](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/impl/ChannelBitInputStream.java), [ChannelBitOutputStream](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/impl/ChannelBitOutputStream.java) | Buffered channel streams |
| BitStreamMetrics | Reference | [BitStreamMetrics](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/io/BitStreamMetrics.java) | Read/write counters and flush count |
| BitStreamCodec / BitStreamCodecSupport | Reference | [BitStreamCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/BitStreamCodec.java), [BitStreamCodecSupport](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/BitStreamCodecSupport.java) | Streaming codec contract and fixed-width/little-endian helpers |
| BitUtil and ZigZagUtil | Reference | [BitUtil](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/util/BitUtil.java), [ZigZagUtil](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/util/ZigZagUtil.java) | Single-field bit helpers and ZigZag mapping |

## Fixed and Variable-Length Integer Primitives

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Integer | Reference | [Integer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/Integer.java) |  |
| Unsigned Integer | Reference | [UnsignedInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/UnsignedInteger.java) |  |
| Decimal | Reference | [Decimal](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/Decimal.java) |  |
| VarUnsignedInteger | Reference | [VarUnsignedInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/VarUnsignedInteger.java) |  |
| UnaryInteger | Reference | [UnaryInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/UnaryInteger.java) |  |
| Elias Coded Integer (Gamma, Delta, Omega) | Reference | [EliasGammaInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/EliasGammaInteger.java), [EliasDeltaInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/EliasDeltaInteger.java), [EliasOmegaInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/EliasOmegaInteger.java) |  |
| Even Rodeh Coded Integer | Reference | [EvenRodehInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/EvenRodehInteger.java) |  |
| Taboo Coded Integer | Reference | [TabooInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/TabooInteger.java) |  |
| Levenstein Coded Integer | Reference | [LevensteinInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/LevensteinInteger.java) |  |
| Comma Coded Integer | Reference | [CommaInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/CommaInteger.java) |  |
| Escape Coded Integer | Reference | [EscapeInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/EscapeInteger.java) |  |
| Golomb Coded Integer | Reference | [GolombInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/GolombInteger.java) |  |
| Gamma Golomb Coded Integer | Reference | [GammaGolombInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/GammaGolombInteger.java) |  |
| Exponential Golomb Coded Integer | Reference | [ExponentialGolombInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/ExponentialGolombInteger.java) |  |
| Rice Coded Integer | Reference | [RiceInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/RiceInteger.java) |  |
| Adaptive Rice Coded Integer | Reference | [AdaptiveRiceInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/AdaptiveRiceInteger.java) |  |
| Fibonacci Coded Integer | Reference | [FibonacciInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/FibonacciInteger.java) |  |
| Boldi Vigna Zeta Coded Integer | Reference | [BoldiVignaInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/BoldiVignaInteger.java) |  |
| Big Unsigned Integer | Reference | [BigUnsignedInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/BigUnsignedInteger.java) |  |
| Big Integer | Reference | [BigInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/BigInteger.java) |  |
| Big Decimal | Reference | [BigDecimal](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/BigDecimal.java) |  |
| Base-128 Varint | Reference | [Base128Varint](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/Base128Varint.java) |  |
| Boolean | Reference | [Boolean](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/Boolean.java) | Single-bit boolean primitive |

## Array, Symbol, Object and Iterator Primitives

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Array | Reference | [Array](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/array/Array.java) |  |
| Indexed Array | Reference | [IndexedArray](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/array/IndexedArray.java) |  |
| Sparse Array | Reference | [SparseArray](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/array/SparseArray.java) |  |
| Smaz Coded String | Reference | [SmazCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/SmazCodec.java) |  |
| Varicode String | Reference | [VaricodeCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/VaricodeCodec.java) |  |
| Morse Coded String | Reference | [MorseCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/MorseCodec.java) |  |
| Variable Name Coded String | Reference | [VariableNameCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/VariableNameCodec.java) |  |
| Symbol Table | Reference | [SymbolTable](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/SymbolTable.java) |  |
| Generic Trie | Reference | [Trie](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/Trie.java), [StringTrie](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/StringTrie.java) |  |
| Map SerDe | Reference | [MapSerDe](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/object/MapSerDe.java) |  |
| Object SerDe | Reference | [ObjectSerDe](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/object/ObjectSerDe.java) |  |
| ZigZag Iterator | Reference | [ZigZagIterator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/iterator/ZigZagIterator.java) |  |
| Slurm Iterator | Reference | [SlurmIterator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/iterator/SlurmIterator.java) |  |
| Interleaving Iterator | Reference | [InterleavingIterator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/iterator/InterleavingIterator.java) |  |
| Symbol, SymbolMultiton, SymbolIterator and SymbolSequenceCodec | Reference | [Symbol](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/Symbol.java), [SymbolMultiton](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/SymbolMultiton.java), [SymbolIterator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/SymbolIterator.java), [SymbolSequenceCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/symbol/SymbolSequenceCodec.java) | Symbol model and DNA-style sequence coding |

## Statistical, Adaptive and Contextual Encoding

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Shannon Fano Coding and SerDe | Reference | [ShannonFanoCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/ShannonFanoCodec.java) |  |
| Tunstall Coding and SerDe | Reference | [TunstallCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/TunstallCodec.java) |  |
| Huffman Tree Coding and SerDe | Reference | [HuffmanCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/HuffmanCodec.java) |  |
| Arithmetic Encoding and SerDe | Reference | [ArithmeticCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/ArithmeticCodec.java) |  |
| ANS Encoding and SerDe | Reference | [AnsCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/AnsCodec.java) |  |
| Start-Stop Encoding and SerDe | Reference | [StartStopInteger](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/primitives/StartStopInteger.java) |  |
| Delta Encoding and SerDe | Reference | [DeltaCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/DeltaCodec.java) |  |
| Range Encoding and SerDe | Reference | [RangeCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/RangeCodec.java) |  |
| Roaring Bitmaps and SerDe | Reference | [RoaringBitmap](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/RoaringBitmap.java) |  |
| CABAC and SerDe | Reference | [CabacCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/CabacCodec.java) |  |
| BWT and SerDe (Regular, SuffixTree) | Partial | [BurrowsWheelerCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/BurrowsWheelerCodec.java) (Regular) | Regular BWT implemented; suffix-tree variant still needed. |
| ACB and SerDe | Reference | [AcbCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/AcbCodec.java) |  |
| DMC and SerDe | Reference | [DmcCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/DmcCodec.java) |  |
| CTW and SerDe | Reference | [CtwCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/CtwCodec.java) |  |
| PPM and SerDe | Reference | [PpmCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/PpmCodec.java) |  |
| RLE and SerDe | Reference | [RunLengthCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/RunLengthCodec.java) |  |
| MTF and SerDe | Reference | [MoveToFrontCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/MoveToFrontCodec.java) |  |
| Canonical Huffman Encoding and SerDe | Reference | [CanonicalHuffmanCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/CanonicalHuffmanCodec.java), [CanonicalHuffman](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/CanonicalHuffman.java) |  |
| Adaptive Huffman Encoding and SerDe | Reference | [AdaptiveHuffmanCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/AdaptiveHuffmanCodec.java) |  |
| Interleaved rANS Encoding and SerDe | Reference | [InterleavedAnsCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/InterleavedAnsCodec.java) |  |
| Tabled ANS (tANS) Codec | Reference | [TansCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/TansCodec.java) |  |
| Token Arithmetic Coding (caller distributions) | Reference | [TokenArithmeticCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/TokenArithmeticCodec.java) |  |

## Dictionary, LZ, Columnar and Shared-Dictionary

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Byte Pair Encoding and SerDe | Reference | [BpeCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/BpeCodec.java) |  |
| N-Gram Coding and SerDe | Reference | [NgramCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/NgramCodec.java) |  |
| LZW Encoding and SerDe | Reference | [LzwCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/LzwCodec.java) |  |
| LZ Encoding and SerDe | Reference | [LzCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/LzCodec.java) |  |
| LZ77 Match Finder (hash chains) | Reference | [Lz77MatchFinder](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/Lz77MatchFinder.java) |  |
| ZStandard and SerDe | Partial | [ZstandardCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/ZstandardCodec.java) | Valid frame header plus raw/RLE block subset; compressed blocks/checksums are future work. |
| Snappy Encoding and SerDe | Partial | [SnappyCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/SnappyCodec.java) | Educational LZ framing over shared LZ77 matching; full Snappy framing/CRC is future work. |
| Brotli and SerDe | Partial | [BrotliCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/BrotliCodec.java) | Educational LZ77 token stream; full Brotli dictionary/context modeling is future work. |
| Stream Delta Encoder | Reference | [StreamDeltaEncoder](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/StreamDeltaEncoder.java) |  |
| Frame-of-Reference + Bit Packing | Reference | [FrameOfReference](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/FrameOfReference.java) |  |
| Byte Stream Split (32/64-bit) | Reference | [ByteStreamSplit](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/ByteStreamSplit.java) |  |
| FSST Static Symbol Table | Reference | [FsstCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/FsstCodec.java) |  |
| ALP Lossless Float Compression | Reference | [AlpCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/AlpCodec.java) |  |
| RFC 9842 dcb Shared Dictionary Framing | Reference | [DcbCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/DcbCodec.java), [SharedDictionaryHint](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/SharedDictionaryHint.java) |  |
| RFC 9842 dcz Shared Dictionary Framing | Reference | [DczCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/DczCodec.java) |  |
| Use-As-Dictionary / Available-Dictionary Helpers | Reference | [DictionaryTransportSupport](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/codes/DictionaryTransportSupport.java) |  |

## Composition, Container, Integrity, Succinct and Query

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Rank/Select and Wavelet Tree | Reference | [RankSelectBitVector](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/succinct/RankSelectBitVector.java), [WaveletTree](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/succinct/WaveletTree.java) |  |
| Invertible Bit-Stream Transform | Reference | [BitStreamTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/transform/BitStreamTransform.java) |  |
| Transform + Codec Composition | Reference | [ChainedBitStreamCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/transform/ChainedBitStreamCodec.java) |  |
| Progressive Decoder Hint | Reference | [ProgressiveHint](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/ProgressiveHint.java) |  |
| Seekable Independent Chunks | Reference | [SeekableChunkCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/SeekableChunkCodec.java) |  |
| Configurable CRC (including FT8 0x6757) | Reference | [Crc](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/integrity/Crc.java) |  |
| SHA-256 Digest Helpers | Reference | [Sha256](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/integrity/Sha256.java) |  |
| Buffering Codec Marker | Reference | [BufferingBitStreamCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/bit/BufferingBitStreamCodec.java) |  |
| Transform Graph DAG Framing | Reference | [TransformGraphCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/transform/TransformGraphCodec.java) |  |
| Compressed-Domain Query Helpers | Reference | [CompressedQuerySupport](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/succinct/CompressedQuerySupport.java) |  |

## Signal, Lossy, Learned and Quantized

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Discrete Wavelet Transform (Haar/5-3/9-7) | Reference | [DiscreteWaveletTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/signal/DiscreteWaveletTransform.java) |  |
| Modified DCT (MDCT) | Reference | [ModifiedDiscreteCosineTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/signal/ModifiedDiscreteCosineTransform.java) |  |
| Learned Latent Compression Interface | Reference | [LatentResidualCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/entropy/LatentResidualCodec.java), [LatentHyperprior](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/entropy/LatentHyperprior.java), [LaplaceLatentEntropyModel](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/entropy/LaplaceLatentEntropyModel.java) |  |
| Dimensional Sampler and SerDe | Reference | [DimensionalSampler](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/DimensionalSampler.java) |  |
| Eigenvalue Sampler and SerDe | Reference | [EigenvalueSampler](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/EigenvalueSampler.java) |  |
| HyperLogLog Sampler and SerDe | Reference | [HyperLogLog](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/HyperLogLog.java) |  |
| Dynamic Range Transformer and SerDe | Reference | [DynamicRangeTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/DynamicRangeTransformer.java) |  |
| Differencial Transformer and SerDe | Reference | [DifferentialTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/DifferentialTransformer.java) |  |
| Exponential Range Transformer and SerDe | Reference | [ExponentialRangeTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/ExponentialRangeTransformer.java) |  |
| Clustering Transformer and SerDe | Reference | [ClusteringTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/ClusteringTransformer.java) |  |
| Banding Transformer and SerDe | Reference | [BandingTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/BandingTransformer.java) |  |
| Scalar Quantizer and SerDe | Reference | [ScalarQuantizer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/ScalarQuantizer.java) |  |
| Vector Quantizer and SerDe | Reference | [VectorQuantizer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/VectorQuantizer.java) |  |
| Fractal Transformer and SerDe | Reference | [FractalTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/FractalTransformer.java) |  |
| Periodic Wave Transformers and SerDe | Reference | [PeriodicWaveTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/PeriodicWaveTransformer.java) |  |
| Polynomial Equation Quantizer and SerDe | Reference | [PolynomialEquationQuantizer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/PolynomialEquationQuantizer.java) |  |
| Bloom Filter Quantizer and SerDe | Reference | [BloomFilterQuantizer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/BloomFilterQuantizer.java) |  |
| Regression / Learning Transformer and SerDe | Reference | [RegressionTransformer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/RegressionTransformer.java) |  |
| FFT / DCT Signal Math | Reference | [FastFourierTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/signal/FastFourierTransform.java), [DiscreteCosineTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/signal/DiscreteCosineTransform.java) |  |
| Walsh-Hadamard Transform | Reference | [HadamardTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/signal/HadamardTransform.java) |  |
| Integer Lifting Wavelet Variants | Reference | [DiscreteWaveletTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/signal/DiscreteWaveletTransform.java) |  |
| Group-Wise INT4/INT3/NF4 Quantization + Outliers | Reference | [GroupWiseQuantizer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/GroupWiseQuantizer.java) |  |
| Error-Bounded Orthogonal Block Float Compression | Reference | [OrthogonalBlockFloatCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/OrthogonalBlockFloatCodec.java) |  |
| Seeded Sparse-Sign JL Sketching | Reference | [JohnsonLindenstraussSketch](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/JohnsonLindenstraussSketch.java) |  |
| KV-Cache Delta Coding + Channel Outliers | Reference | [KvCacheDeltaCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/KvCacheDeltaCodec.java) |  |
| Matryoshka Ordered-Prefix Vector Quantization | Reference | [MatryoshkaVectorQuantizer](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/MatryoshkaVectorQuantizer.java) |  |
| Top-K Sparse Delta + Error Feedback | Reference | [TopKSparseDeltaCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/TopKSparseDeltaCodec.java) |  |
| Tensor-Train / MPS Core Packing | Reference | [TensorTrainPacking](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/lossy/TensorTrainPacking.java) |  |

## Specialized, Time-Series, Motion and Event

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Time-Series Codec (Delta-of-Delta / XOR Doubles) | Reference | [TimeSeriesCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/TimeSeriesCodec.java) |  |
| Color Format Convertor | Reference | [ColorFormatConvertor](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/ColorFormatConvertor.java) |  |
| Wave Generator | Reference | [WaveGenerator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/WaveGenerator.java) |  |
| Motion Predictor | Reference | [MotionPredictor](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/MotionPredictor.java) |  |
| Background Value Finder | Reference | [BackgroundValueFinder](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/BackgroundValueFinder.java) |  |
| Shape Binner | Reference | [ShapeBinner](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/ShapeBinner.java) |  |
| Predictive Filtering (None/Sub/Up/Average/Paeth) | Reference | [PredictiveFilter](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/PredictiveFilter.java) |  |
| Rolling Hash and Content-Defined Chunking | Reference | [RollingHash](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/RollingHash.java), [ContentDefinedChunker](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/ContentDefinedChunker.java) |  |
| Perceptual Weights and Masking Hooks | Reference | [PerceptualWeights](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/PerceptualWeights.java) |  |
| Quadtree Partitioning | Reference | [Quadtree](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/Quadtree.java) |  |
| Intra Prediction | Reference | [IntraPredictor](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/IntraPredictor.java) |  |
| Deblocking Loop Filter | Reference | [LoopFilter](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/LoopFilter.java) |  |
| Symplectic Particle Integrator | Reference | [SymplecticIntegrator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/SymplecticIntegrator.java) |  |
| Event-Camera Quadtree + Timestamp Deltas | Reference | [EventCameraQuadtree](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/EventCameraQuadtree.java) |  |
| Error-Bounded Keyframe Decimation | Reference | [KeyframeDecimator](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/KeyframeDecimator.java) |  |
| XOR Rollback State Deltas | Reference | [XorRollbackDelta](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/specialized/XorRollbackDelta.java) |  |

## Graphics, 3D, Mesh, Texture and Animation

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| Gaussian Splat Morton LOD + Residuals | Reference | [GaussianSplatLod](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/GaussianSplatLod.java) |  |
| Quaternion Slerp Spline | Reference | [QuaternionSpline](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/QuaternionSpline.java) |  |
| Blendshape Mutual-Exclusion Bitmasks | Reference | [BlendshapeMask](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/BlendshapeMask.java) |  |
| Motion-Matching Feature Index | Reference | [MotionMatchingIndex](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/MotionMatchingIndex.java) |  |
| Spherical-Harmonic Lightmap Probe | Reference | [SphericalHarmonicProbe](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/SphericalHarmonicProbe.java) |  |
| 3D Morton Ordering | Reference | [Morton3D](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/Morton3D.java) |  |
| Smallest-Three Quaternion Packing + Stage | Reference | [SmallestThreeQuaternion](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/SmallestThreeQuaternion.java), [SmallestThreeQuaternionTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/SmallestThreeQuaternionTransform.java) |  |
| Octahedral Unit-Normal Packing + Stage | Reference | [OctahedralNormal](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/OctahedralNormal.java), [OctahedralNormalTransform](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/OctahedralNormalTransform.java) |  |
| Splat Attribute Atlas + Wavelet | Reference | [SplatAttributeAtlas](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/SplatAttributeAtlas.java) |  |
| Meshlet Cluster Page (Local Indices) | Reference | [MeshletClusterPage](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/MeshletClusterPage.java) |  |
| Texture Endpoint/Selector Transcoding | Reference | [TextureBlockTranscoder](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/TextureBlockTranscoder.java) |  |
| Virtual Texture Mip Deltas | Reference | [VirtualTextureMipDelta](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/VirtualTextureMipDelta.java) |  |
| Pose-Space Deformation Matrices | Reference | [PoseSpaceDeformation](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/graphics/PoseSpaceDeformation.java) |  |

## Video, Audio and Radio

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| 1/8-Rate Latent Temporal Conditioning | Reference | [LatentTemporalConditioner](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/video/LatentTemporalConditioner.java) |  |
| Film-Grain Side Channel | Reference | [FilmGrainSideChannel](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/video/FilmGrainSideChannel.java) |  |
| L2-Normalized Factorized RVQ | Reference | [FactorizedRvq](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/audio/FactorizedRvq.java) |  |
| APRS Base-91 | Reference | [AprsBase91](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/radio/AprsBase91.java) |  |
| FT8 77-bit Payload + CRC-14 Framing | Reference | [Ft8CrcFrame](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/radio/Ft8CrcFrame.java) |  |
| FT8/FT4 LDPC(174,91) Parity + Verification | Reference | [Ft8Ldpc](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/radio/Ft8Ldpc.java) |  |
| Sinusoidal Vocoder Frame Coding | Reference | [SinusoidalVocoder](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/audio/SinusoidalVocoder.java) |  |
| Semantic-First Multi-Scale Audio RVQ + ProgressiveHint | Reference | [SemanticAudioRvq](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/audio/SemanticAudioRvq.java) |  |
| LT/Raptor XOR Fountain Coding + StreamCodec Hint | Reference | [XorFountainCodec](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/src/main/java/org/dcp/entities/radio/XorFountainCodec.java) |  |

## Integrated Examples and Showcases

| Feature / Primitive | Status | Reference implementation | Notes |
|---|---|---|---|
| SIREN Coordinate Demo | Reference | [SirenCoordinateExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/learned/SirenCoordinateExample.java) |  |
| Real-World 3D Mesh Example (Utah Teapot) | Reference | [TeapotMeshCompressionExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/graphics/TeapotMeshCompressionExample.java) |  |
| Next-Gen Video Example | Reference | [NextGenVideoExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/video/NextGenVideoExample.java) |  |
| Teapot Splat LOD Example | Reference | [TeapotSplatLodExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/graphics/TeapotSplatLodExample.java) |  |
| Audio/Radio Example | Reference | [NextGenRadioAudioExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/radio/NextGenRadioAudioExample.java) |  |
| Teapot Graph Compression Example | Reference | [TeapotGraphCompressionExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/graphics/TeapotGraphCompressionExample.java) |  |
| Splat Fountain LOD Example | Reference | [TeapotSplatFountainExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/graphics/TeapotSplatFountainExample.java) |  |
| Shared-Dictionary Telemetry Example | Reference | [SharedDictionaryTelemetryExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/radio/SharedDictionaryTelemetryExample.java) |  |
| Event-Camera Morton Example | Reference | [EventCameraMortonExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/graphics/EventCameraMortonExample.java) |  |
| Tensor-Train Coordinate Example | Reference | [TensorTrainCoordinateExample](https://github.com/DataCompressionPrimitives/DCP-Java/blob/main/examples/src/main/java/org/dcp/examples/learned/TensorTrainCoordinateExample.java) |  |

## Full-Implementation Backlog (Planned / Partial)

The following items are required for a standards-complete implementation but are not fully covered by the Java reference yet. Partial items should be extended in place; planned items are additive.

| Area | Status | Gap / required work |
|---|---|---|
| Entropy / containers | Planned | DEFLATE/zlib/gzip (RFC 1950/1951/1952) standalone codecs with stored/fixed/dynamic Huffman blocks. |
| Dictionary / LZ | Planned | LZ4/LZ4HC block and frame formats; full compressed Zstandard blocks/checksums/dictionaries; full Snappy framed format/CRC; full Brotli static dictionary and context modeling. |
| Contextual | Partial | Suffix-tree based BWT construction and index serialization; reference currently covers regular BWT only. |
| Columnar / analytical | Planned | Parquet-style RLE/bit-packing hybrid, DELTA_BINARY_PACKED, DELTA_LENGTH_BYTE_ARRAY and DELTA_BYTE_ARRAY, plus dictionary-page framing. |
| Error correction / radio | Partial | Reference has FT8/FT4 CRC and LDPC(174,91) plus systematic LT-style XOR fountain coding; add general Reed-Solomon, BCH, general LDPC and standards-compatible Raptor/RaptorQ fountain coding. |
| Graph compression | Partial | Composable CSR + Morton + delta-varint + entropy pipeline is demonstrated in an example; promote a reusable adjacency-graph codec/hint with vertex reordering metadata. |
| Image formats | Partial | Examples cover PNG decoding, baseline grayscale JPEG and simplified JPEG 2000-style wavelets; full PNG modes, JPEG progressive/arithmetic, full JPEG 2000 and modern formats (WebP/AVIF) remain. |
| Audio formats | Partial | MP3-style granule example, sinusoidal vocoder, RVQ and semantic audio framing exist; standards-complete MP3/AAC/Opus/FLAC codecs and containers remain. |
| Video / containers | Partial | MP4-style B/P frame and VVC-style intra demonstrations plus temporal/video primitives exist; full ISOBMFF mux/demux and H.264/HEVC/VVC/AV1 bitstream codecs remain. |
| Conformance and parity | Planned | Shared golden vectors for every primitive across language implementations, plus automated cross-language comparison for hints, malformed inputs and boundary values. |
| Security / integrity | Planned | Add fast non-cryptographic hashes (xxHash/XXH3) and modern cryptographic hashes (SHA-3/BLAKE3) alongside the existing configurable CRC and SHA-256 helpers. |
| Parallelism | Planned | Optional parallel chunk/block codecs with deterministic bit-exact output and memory-budget hints. |

## Full-Implementation Definition of Done

- Every Reference row has a streaming API, immutable hints, validation, API docs and focused tests (boundaries, malformed input, deterministic roundtrips, known-answer vectors where a standard exists).

- Every codec declares its hint type and wire/header behavior; self-describing formats validate or ignore hints consistently, and prefix/progressive formats document unread trailing bytes.

- Every language implementation updates `LANGUAGES.md`, this file, examples and cross-language conformance vectors.

- The repository gate (format/lint, clean test, build, docs) passes before release.
