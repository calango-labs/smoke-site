---
title: "IRainImpactSurface"
description: "An additional world surface that can intercept rain, such as authored water without a physics collider."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainPresentation.cs)

An additional world surface that can intercept rain, such as authored water without a physics collider.

```csharp
public interface IRainImpactSurface
```

## Methods

### TryRaycast(Vector3, Vector3, float, out float, out Vector3)

```csharp
bool TryRaycast(Vector3 origin, Vector3 direction, float maxDistance, out float distance, out Vector3 normal)
```

Returns a hit within the normalized ray's range, with its distance in meters and its world-space normal.
