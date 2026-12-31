---
title: "AssetRegistry"
description: "Immutable snapshot of approved asset IDs and absolute paths."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/AssetRegistry.cs)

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
