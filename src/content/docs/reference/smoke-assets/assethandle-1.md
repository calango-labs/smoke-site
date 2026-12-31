---
title: "AssetHandle<T>"
description: "Generational handle referencing a cached asset in an AssetCache<T>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetCache.cs)

Generational handle referencing a cached asset in an [`AssetCache<T>`](/reference/smoke-assets/assetcache-1/).

```csharp
public readonly struct AssetHandle<T> : IEquatable<AssetHandle<T>> where T : class
```

## Constructors

### AssetHandle(uint, uint)

```csharp
public AssetHandle(uint Index, uint Generation)
```

Generational handle referencing a cached asset in an [`AssetCache<T>`](/reference/smoke-assets/assetcache-1/).

## Properties

```csharp
public uint Index { get; init; }
public uint Generation { get; init; }
public static AssetHandle<T> Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(AssetHandle<T> left, AssetHandle<T> right)
public static bool operator ==(AssetHandle<T> left, AssetHandle<T> right)
```
