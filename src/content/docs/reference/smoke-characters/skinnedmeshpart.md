---
title: "SkinnedMeshPart"
description: "A tagged, independently visible mesh subset in a shared skin and texture index space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/SkinnedMeshAssembler.cs)

A tagged, independently visible mesh subset in a shared skin and texture index space.

```csharp
public readonly struct SkinnedMeshPart : IEquatable<SkinnedMeshPart>
```

## Constructors

### SkinnedMeshPart(SkinnedMeshData, ulong)

```csharp
public SkinnedMeshPart(SkinnedMeshData Mesh, ulong Regions = 0)
```

A tagged, independently visible mesh subset in a shared skin and texture index space.

## Properties

```csharp
public SkinnedMeshData Mesh { get; init; }
public ulong Regions { get; init; }
```

## Methods

```csharp
public bool IsVisible(ulong hiddenRegions)
```

## Operators

```csharp
public static bool operator !=(SkinnedMeshPart left, SkinnedMeshPart right)
public static bool operator ==(SkinnedMeshPart left, SkinnedMeshPart right)
```

## Related types

[`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/)
