---
title: "PackArchiveReader"
description: "Thread-safe random-access reader for .smpak archives using OS file handles without allocating during steady-state reads."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/PackArchive.cs)

Thread-safe random-access reader for `.smpak` archives using OS file handles without allocating during steady-state reads.

```csharp
public sealed class PackArchiveReader : IDisposable
```

## Properties

```csharp
public int EntryCount { get; }
```

## Methods

### Open(string)

```csharp
public static PackArchiveReader Open(string filePath)
```

Opens and validates a `.smpak` archive file, verifying its table integrity hash.

### TryReadInto(string, Span&lt;byte>, out int, ZstandardCodecBuffer?, Span&lt;byte>)

```csharp
public bool TryReadInto(string virtualPath, Span<byte> destination, out int bytesRead, ZstandardCodecBuffer? codec = null, Span<byte> scratchCompressed = default)
```

Reads and verifies an entry into `destination`. Supply a reusable `codec` and `scratchCompressed` buffer for zero-allocation reads.

### ReadAllBytes(string, ZstandardCodecBuffer?)

```csharp
public byte[] ReadAllBytes(string virtualPath, ZstandardCodecBuffer? codec = null)
```

Reads an entire entry into a newly allocated array.

Signatures without a description:

```csharp
public bool Contains(string virtualPath)
public bool TryGetUncompressedSize(string virtualPath, out int size)
public void Dispose()
```

## Related types

[`ZstandardCodecBuffer`](/reference/smoke-core/zstandardcodecbuffer/)
