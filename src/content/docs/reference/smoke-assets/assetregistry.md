---
title: "AssetRegistry"
description: "Immutable snapshot of approved asset IDs and absolute paths."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AssetRegistry.cs)

Immutable snapshot of approved asset IDs and absolute paths. Reads only library metadata.

```csharp
public sealed class AssetRegistry
```

## Properties

```csharp
public static AssetRegistry Empty { get; }
public FrozenDictionary<string, string> Entries { get; }
```

## Methods

```csharp
public static AssetRegistry Load(string libraryPath)
```
