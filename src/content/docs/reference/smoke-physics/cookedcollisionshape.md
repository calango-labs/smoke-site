---
title: "CookedCollisionShape"
description: "Pre-cooked binary collision shape (SMCS v1) for zero-import-overhead static collider streaming."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/CookedCollisionShape.cs)

Pre-cooked binary collision shape (`SMCS` v1) for zero-import-overhead static collider streaming.

```csharp
public sealed class CookedCollisionShape
```

## Properties

```csharp
public CookedShapeKind Kind { get; }
public Vector3 Dimensions { get; }
public ReadOnlySpan<CookedChildShape> Children { get; }
```

## Methods

### Write(BinaryWriter)

```csharp
public void Write(BinaryWriter writer)
```

Serializes this cooked shape in `SMCS` v1 binary format.

### Read(BinaryReader)

```csharp
public static CookedCollisionShape Read(BinaryReader reader)
```

Reads and validates a cooked shape from `SMCS` v1 binary format.

Signatures without a description:

```csharp
public static CookedCollisionShape CreateBox(Vector3 size)
public static CookedCollisionShape CreateSphere(float radius)
public static CookedCollisionShape CreateCapsule(float radius, float cylinderLength)
public static CookedCollisionShape CreateCompound(ReadOnlySpan<CookedChildShape> children)
```

## Related types

[`CookedChildShape`](/reference/smoke-physics/cookedchildshape/), [`CookedShapeKind`](/reference/smoke-physics/cookedshapekind/)
