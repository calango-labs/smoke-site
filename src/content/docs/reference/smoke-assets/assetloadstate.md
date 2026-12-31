---
title: "AssetLoadState"
description: "Lifecycle state of an entry tracked by AssetCache<T>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetCache.cs)

Lifecycle state of an entry tracked by [`AssetCache<T>`](/reference/smoke-assets/assetcache-1/).

```csharp
public enum AssetLoadState : byte
```

## Values

- `Unloaded = 0`
- `Loading = 1`
- `Ready = 2`
- `Failed = 3`
