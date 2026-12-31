---
title: "ZstandardCodecBuffer"
description: "Reusable Zstandard encoder/decoder wrapper that resets native contexts across streaming calls to avoid per-chunk native context allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/ZstandardCodecBuffer.cs)

Reusable Zstandard encoder/decoder wrapper that resets native contexts across streaming calls to avoid per-chunk native context allocations.

```csharp
public sealed class ZstandardCodecBuffer : IDisposable
```

## Constructors

### ZstandardCodecBuffer(ZstandardDictionary, int)

```csharp
public ZstandardCodecBuffer(ZstandardDictionary dictionary, int quality = 3)
```

Creates a reusable Zstandard codec bound to a pre-trained `ZstandardDictionary`.

Signatures without a description:

```csharp
public ZstandardCodecBuffer(int quality = 3)
```

## Methods

### TryCompress(ReadOnlySpan&lt;byte>, Span&lt;byte>, out int)

```csharp
public bool TryCompress(ReadOnlySpan<byte> source, Span<byte> destination, out int bytesWritten)
```

Compresses `source` into `destination`, resetting the encoder for reuse.

### TryDecompress(ReadOnlySpan&lt;byte>, Span&lt;byte>, out int)

```csharp
public bool TryDecompress(ReadOnlySpan<byte> source, Span<byte> destination, out int bytesWritten)
```

Decompresses `source` into `destination`, resetting the decoder for reuse.

Signatures without a description:

```csharp
public void Dispose()
```
