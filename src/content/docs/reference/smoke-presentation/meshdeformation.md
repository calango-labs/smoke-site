---
title: "MeshDeformation"
description: "Public class in Smoke.Presentation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Presentation`](/reference/smoke-presentation/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Presentation/MeshDeformation.cs)

```csharp
public static class MeshDeformation
```

## Methods

```csharp
public static void ApplyImpact(ref MeshDeformationLattice lattice, Vector3 localPoint, Vector3 localInward, Vector3 halfSize, float displacementMeters, ReadOnlySpan<DeformationResponse> responses, float radiusNormalized = 1.25)
public static void Repair(ref MeshDeformationLattice lattice, float recoveryFraction01)
```

## Related types

[`MeshDeformationLattice`](/reference/smoke-graphics-abstractions/meshdeformationlattice/), [`DeformationResponse`](/reference/smoke-presentation/deformationresponse/)
