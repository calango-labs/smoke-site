---
title: "VirtualAssetStore"
description: "Layered virtual asset store resolving loose override files first, followed by mounted PackArchiveReader layers in reverse mount order (last mounted wins)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/VirtualAssetStore.cs)

Layered virtual asset store resolving loose override files first, followed by mounted [`PackArchiveReader`](/reference/smoke-assets/packarchivereader/) layers in reverse mount order (last mounted wins).

```csharp
public sealed class VirtualAssetStore : IDisposable
```

## Constructors

```csharp
public VirtualAssetStore(bool ownsPacks = true)
```

## Properties

```csharp
public int PackCount { get; }
public string? OverrideDirectory { get; }
```

## Methods

### SetOverrideDirectory(string?)

```csharp
public void SetOverrideDirectory(string? directoryPath)
```

Sets or clears a loose filesystem directory checked before any mounted pack.

### RefreshOverrides()

```csharp
public void RefreshOverrides()
```

Re-indexes files in [`VirtualAssetStore.OverrideDirectory`](/reference/smoke-assets/virtualassetstore/) for zero-allocation virtual path lookups.

### MountPack(PackArchiveReader)

```csharp
public void MountPack(PackArchiveReader archive)
```

Mounts a pack archive at the highest pack priority.

Signatures without a description:

```csharp
public bool Exists(string virtualPath)
public bool TryGetSize(string virtualPath, out int size)
public bool TryReadInto(string virtualPath, Span<byte> destination, out int bytesRead, ZstandardCodecBuffer? codec = null, Span<byte> scratchCompressed = default)
public byte[] ReadAllBytes(string virtualPath, ZstandardCodecBuffer? codec = null)
public void Dispose()
```

## Related types

[`PackArchiveReader`](/reference/smoke-assets/packarchivereader/), [`ZstandardCodecBuffer`](/reference/smoke-core/zstandardcodecbuffer/)
