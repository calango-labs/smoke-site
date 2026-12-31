---
title: "HeightmapDecoder"
description: "Decodes Zstandard-compressed unsigned 16-bit terrain samples into an exact-size buffer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/HeightmapDecoder.cs)

Decodes Zstandard-compressed unsigned 16-bit terrain samples into an exact-size buffer.

```csharp
public static class HeightmapDecoder
```

## Methods

```csharp
public static void Decode(ReadOnlySpan<byte> source, Span<ushort> destination)
public static void Decode(Stream source, Span<ushort> destination)
```
