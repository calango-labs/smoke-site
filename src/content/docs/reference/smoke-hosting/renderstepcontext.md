---
title: "RenderStepContext"
description: "Per-frame rendering slice passed to IRenderSubsystem.OnRender via GameHost.RenderFrame."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameStepContexts.cs)

Per-frame rendering slice passed to [`IRenderSubsystem.OnRender`](/reference/smoke-hosting/irendersubsystem/) via [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/).

```csharp
public readonly struct RenderStepContext : IEquatable<RenderStepContext>
```

## Constructors

### RenderStepContext(IViewportRenderer, Vector3, float, float, bool, float, uint, uint)

```csharp
public RenderStepContext(IViewportRenderer Renderer, Vector3 CameraEye, float RenderDeltaSeconds, float InterpolationAlpha, bool IsSimulationPaused, float CameraSubmersionMeters = 0, uint DrawableWidth = 0, uint DrawableHeight = 0)
```

Per-frame rendering slice passed to [`IRenderSubsystem.OnRender`](/reference/smoke-hosting/irendersubsystem/) via [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/).

## Properties

```csharp
public IViewportRenderer Renderer { get; init; }
public Vector3 CameraEye { get; init; }
public float RenderDeltaSeconds { get; init; }
public float InterpolationAlpha { get; init; }
public bool IsSimulationPaused { get; init; }
public float CameraSubmersionMeters { get; init; }
public uint DrawableWidth { get; init; }
public uint DrawableHeight { get; init; }
```

## Operators

```csharp
public static bool operator !=(RenderStepContext left, RenderStepContext right)
public static bool operator ==(RenderStepContext left, RenderStepContext right)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/)
