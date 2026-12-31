---
title: "PrimitiveMeshBuilder"
description: "Public class in Smoke.Hosting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/PrimitiveMeshBuilder.cs)

```csharp
public static class PrimitiveMeshBuilder
```

## Methods

### CreateBox()

```csharp
public static MeshData CreateBox()
```

A white unit box centered on the origin, with flat face normals.

### CreateSphere(int, int)

```csharp
public static MeshData CreateSphere(int slices = 24, int stacks = 16)
```

A white UV sphere of diameter 1 centered on the origin, with outward unit normals.

## Related types

[`MeshData`](/reference/smoke-graphics-abstractions/meshdata/)
