---
title: "LocalLightCollectionContext"
description: "Frame rendering parameters passed to each registered ILocalLightSource."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/LocalLightingModule.cs)

Frame rendering parameters passed to each registered [`ILocalLightSource`](/reference/smoke-world/ilocallightsource/).

```csharp
public readonly struct LocalLightCollectionContext : IEquatable<LocalLightCollectionContext>
```

## Constructors

### LocalLightCollectionContext(IViewportRenderer, Vector3, float)

```csharp
public LocalLightCollectionContext(IViewportRenderer Renderer, Vector3 CameraEye, float RenderDeltaSeconds)
```

Frame rendering parameters passed to each registered [`ILocalLightSource`](/reference/smoke-world/ilocallightsource/).

## Properties

```csharp
public IViewportRenderer Renderer { get; init; }
public Vector3 CameraEye { get; init; }
public float RenderDeltaSeconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(LocalLightCollectionContext left, LocalLightCollectionContext right)
public static bool operator ==(LocalLightCollectionContext left, LocalLightCollectionContext right)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/)
