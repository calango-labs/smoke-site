---
title: "VisualHardwareAvailability"
description: "Probe result reporting whether real GPU swapchain readback is available on this machine."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection.Visual`](/reference/smoke-inspection-visual/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/Visual/VisualHardwarePolicy.cs)

Probe result reporting whether real GPU swapchain readback is available on this machine.

```csharp
public sealed record VisualHardwareAvailability : IEquatable<VisualHardwareAvailability>
```

## Constructors

### VisualHardwareAvailability(bool, string, GraphicsDeviceInfo?)

```csharp
public VisualHardwareAvailability(bool Available, string Reason, GraphicsDeviceInfo? Device)
```

Probe result reporting whether real GPU swapchain readback is available on this machine.

## Properties

```csharp
public bool Available { get; init; }
public string Reason { get; init; }
public GraphicsDeviceInfo? Device { get; init; }
```

## Operators

```csharp
public static bool operator !=(VisualHardwareAvailability? left, VisualHardwareAvailability? right)
public static bool operator ==(VisualHardwareAvailability? left, VisualHardwareAvailability? right)
```

## Related types

[`GraphicsDeviceInfo`](/reference/smoke-graphics-abstractions/graphicsdeviceinfo/)
