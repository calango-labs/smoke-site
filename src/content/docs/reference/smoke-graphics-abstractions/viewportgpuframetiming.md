---
title: "ViewportGpuFrameTiming"
description: "Elapsed GPU time for a successful present."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Elapsed GPU time for a successful present.

```csharp
public readonly struct ViewportGpuFrameTiming : IEquatable<ViewportGpuFrameTiming>
```

## Constructors

### ViewportGpuFrameTiming(ulong, double, double, double)

```csharp
public ViewportGpuFrameTiming(ulong Present, double Milliseconds, double ShadowMilliseconds, double SceneMilliseconds = 0)
```

Elapsed GPU time for a successful present.

- `Present`: Presented frame index associated with this sample.
- `Milliseconds`: From the start of the command buffer to the end of the color render pass, shadow pass included.
- `ShadowMilliseconds`: From the start of the command buffer to the end of the shadow pass; near zero without shadows.
- `SceneMilliseconds`: The scene render pass: opaque and alpha-tested geometry, sky and translucent geometry.

## Properties

### Present

```csharp
public ulong Present { get; init; }
```

Presented frame index associated with this sample.

### Milliseconds

```csharp
public double Milliseconds { get; init; }
```

From the start of the command buffer to the end of the color render pass, shadow pass included.

### ShadowMilliseconds

```csharp
public double ShadowMilliseconds { get; init; }
```

From the start of the command buffer to the end of the shadow pass; near zero without shadows.

### SceneMilliseconds

```csharp
public double SceneMilliseconds { get; init; }
```

The scene render pass: opaque and alpha-tested geometry, sky and translucent geometry.

### PostMilliseconds

```csharp
public double PostMilliseconds { get; }
```

Remaining GPU time after shadow and scene passes (post-processing and UI).

## Operators

```csharp
public static bool operator !=(ViewportGpuFrameTiming left, ViewportGpuFrameTiming right)
public static bool operator ==(ViewportGpuFrameTiming left, ViewportGpuFrameTiming right)
```
