---
title: "ShadowCascadeFitRequest"
description: "Inputs for fitting directional shadow cascades around the camera frustum and scene bounds."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ShadowCascadeFitter.cs)

Inputs for fitting directional shadow cascades around the camera frustum and scene bounds.

```csharp
public readonly struct ShadowCascadeFitRequest : IEquatable<ShadowCascadeFitRequest>
```

## Constructors

### ShadowCascadeFitRequest(Vector3, Vector3, float, BoundingBox3, Vector3, float, float, float, float, float, int, int, float, float)

```csharp
public ShadowCascadeFitRequest(Vector3 LightDirectionToLight, Vector3 ModelCenter, float ModelScale, BoundingBox3 CameraBounds, Vector3 Eye, float Aspect, float FocalLength, float NearPlane, float FarPlane, float ShadowDistance, int CascadeCount, int ShadowMapSize, float SplitLogWeight = 0.7, float NormalOffsetTexels = 2)
```

Inputs for fitting directional shadow cascades around the camera frustum and scene bounds.

## Properties

```csharp
public Vector3 LightDirectionToLight { get; init; }
public Vector3 ModelCenter { get; init; }
public float ModelScale { get; init; }
public BoundingBox3 CameraBounds { get; init; }
public Vector3 Eye { get; init; }
public float Aspect { get; init; }
public float FocalLength { get; init; }
public float NearPlane { get; init; }
public float FarPlane { get; init; }
public float ShadowDistance { get; init; }
public int CascadeCount { get; init; }
public int ShadowMapSize { get; init; }
public float SplitLogWeight { get; init; }
public float NormalOffsetTexels { get; init; }
```

## Operators

```csharp
public static bool operator !=(ShadowCascadeFitRequest left, ShadowCascadeFitRequest right)
public static bool operator ==(ShadowCascadeFitRequest left, ShadowCascadeFitRequest right)
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
