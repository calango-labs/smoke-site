---
title: "MeshDent"
description: "Mesh-local deformation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshDent.cs)

Mesh-local deformation. The displacement cap also bounds the maximum falloff gradient.

```csharp
public readonly struct MeshDent : IEquatable<MeshDent>
```

## Constructors

### MeshDent(Vector3, Vector3, float, float)

```csharp
public MeshDent(Vector3 Center, Vector3 Inward, float Radius, float Depth)
```

Mesh-local deformation. The displacement cap also bounds the maximum falloff gradient.

## Fields

```csharp
public const float MaximumDepth = 0.12
```

## Properties

```csharp
public Vector3 Center { get; init; }
public Vector3 Inward { get; init; }
public float Radius { get; init; }
public float Depth { get; init; }
public float ClampedDepth { get; }
```

## Methods

```csharp
public Vector3 Displace(Vector3 position)
```

## Operators

```csharp
public static bool operator !=(MeshDent left, MeshDent right)
public static bool operator ==(MeshDent left, MeshDent right)
```
