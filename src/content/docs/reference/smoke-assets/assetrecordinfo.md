---
title: "AssetRecordInfo"
description: "Diagnostic snapshot of a single asset entry in AssetCache<T>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetCache.cs)

Diagnostic snapshot of a single asset entry in [`AssetCache<T>`](/reference/smoke-assets/assetcache-1/).

```csharp
public readonly struct AssetRecordInfo : IEquatable<AssetRecordInfo>
```

## Constructors

### AssetRecordInfo(string, AssetLoadState, int, long, string?)

```csharp
public AssetRecordInfo(string Key, AssetLoadState State, int RefCount, long Version, string? Error)
```

Diagnostic snapshot of a single asset entry in [`AssetCache<T>`](/reference/smoke-assets/assetcache-1/).

## Properties

```csharp
public string Key { get; init; }
public AssetLoadState State { get; init; }
public int RefCount { get; init; }
public long Version { get; init; }
public string? Error { get; init; }
```

## Operators

```csharp
public static bool operator !=(AssetRecordInfo left, AssetRecordInfo right)
public static bool operator ==(AssetRecordInfo left, AssetRecordInfo right)
```

## Related types

[`AssetLoadState`](/reference/smoke-assets/assetloadstate/)
