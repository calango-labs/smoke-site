---
title: "TextureMipStreamingStats"
description: "Live diagnostics for Vulkan Host Image Copy uploads and dynamic mip residency."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Live diagnostics for Vulkan Host Image Copy uploads and dynamic mip residency.

```csharp
public readonly struct TextureMipStreamingStats : IEquatable<TextureMipStreamingStats>
```

## Constructors

### TextureMipStreamingStats(bool, bool, long, ulong, long, ulong, int, ulong, ulong, long, long)

```csharp
public TextureMipStreamingStats(bool HostImageCopySupported, bool HostImageCopyActive, long HostImageCopyUploads, ulong HostImageCopyBytes, long StagingFallbackUploads, ulong StagingFallbackBytes, int TrackedTextureCount, ulong ResidentMipBytes, ulong VramBudgetBytes, long PromotionCount, long DemotionCount)
```

Live diagnostics for Vulkan Host Image Copy uploads and dynamic mip residency.

## Properties

```csharp
public bool HostImageCopySupported { get; init; }
public bool HostImageCopyActive { get; init; }
public long HostImageCopyUploads { get; init; }
public ulong HostImageCopyBytes { get; init; }
public long StagingFallbackUploads { get; init; }
public ulong StagingFallbackBytes { get; init; }
public int TrackedTextureCount { get; init; }
public ulong ResidentMipBytes { get; init; }
public ulong VramBudgetBytes { get; init; }
public long PromotionCount { get; init; }
public long DemotionCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(TextureMipStreamingStats left, TextureMipStreamingStats right)
public static bool operator ==(TextureMipStreamingStats left, TextureMipStreamingStats right)
```
