---
title: "MeshDeformationLattice"
description: "Compact 3×2×4 (24-node) volumetric Free-Form Deformation (FFD) lattice in mesh-local coordinates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshDeformationLattice.cs)

Compact 3×2×4 (24-node) volumetric Free-Form Deformation (FFD) lattice in mesh-local coordinates. Supports zero-allocation trilinear displacement, exact analytic Jacobian normal/tangent transforms, and 16-bit fixed-point quantization (144 bytes) for compact serialization.

```csharp
public struct MeshDeformationLattice
```

## Fields

```csharp
public const int NodesX = 3
public const int NodesY = 2
public const int NodesZ = 4
public const int NodeCount = 24
public const int QuantizedShortCount = 72
public const float MaxQuantizedMeters = 2
public const float QuantizeScale = 16384
public Vector3 HalfSize
public MeshDeformationLattice.NodeBuffer Displacements
```

## Properties

```csharp
public bool IsActive { readonly get; set; }
```

## Methods

### Evaluate(Vector3, Vector3, Vector3, out Vector3, out Vector3, out Vector3)

```csharp
public readonly void Evaluate(Vector3 localPosition, Vector3 localNormal, Vector3 localTangent, out Vector3 displacedPosition, out Vector3 displacedNormal, out Vector3 displacedTangent)
```

Evaluates trilinear displacement and exact analytic Jacobian normal/tangent deformation at `localPosition`.

### WriteQuantizedInt16(Span&lt;short>)

```csharp
public readonly void WriteQuantizedInt16(Span<short> destination)
```

Writes the 24 node displacements into `destination` (72 Int16 values = 144 bytes).

### ReadQuantizedInt16(Vector3, ReadOnlySpan&lt;short>)

```csharp
public static MeshDeformationLattice ReadQuantizedInt16(Vector3 halfSize, ReadOnlySpan<short> source)
```

Reconstructs a lattice from 72 quantized Int16 values and `halfSize`.

Signatures without a description:

```csharp
public static int NodeIndex(int ix, int iy, int iz)
public static Vector3 NodeRestNormalized(int ix, int iy, int iz)
public void RefreshActive()
public void Clear()
```

## Related types

[`MeshDeformationLattice.NodeBuffer`](/reference/smoke-graphics-abstractions/meshdeformationlattice-nodebuffer/)
