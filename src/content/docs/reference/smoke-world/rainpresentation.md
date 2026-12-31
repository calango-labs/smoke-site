---
title: "RainPresentation"
description: "Streams a bounded volume of wind-driven rain around the camera using the scene's existing depth and collision."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainPresentation.cs)

Streams a bounded volume of wind-driven rain around the camera using the scene's existing depth and collision.

```csharp
public sealed class RainPresentation : IDisposable
```

## Constructors

```csharp
public RainPresentation(IViewportRenderer renderer, RainOptions? options = null)
```

## Methods

### Update(IRaycastSource?, Vector3, float, float, Vector3, bool, IRainImpactSurface?)

```csharp
public void Update(IRaycastSource? physics, Vector3 eye, float dt, float intensity, Vector3 windVelocity, bool submerged = false, IRainImpactSurface? additionalSurface = null)
```

Updates precipitation from a normalized intensity and a world-space wind velocity in meters per second.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`IRainImpactSurface`](/reference/smoke-world/irainimpactsurface/), [`RainOptions`](/reference/smoke-world/rainoptions/)
