---
title: "IRainEnvironmentSource"
description: "Runtime environment inputs needed by RainPresentationSubsystem (physics raycasts, water surface interception, and temporary suppression such as showcases)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/RainPresentationSubsystem.cs)

Runtime environment inputs needed by [`RainPresentationSubsystem`](/reference/smoke-world/rainpresentationsubsystem/) (physics raycasts, water surface interception, and temporary suppression such as showcases).

```csharp
public interface IRainEnvironmentSource
```

## Properties

```csharp
IRaycastSource? Physics { get; }
IRainImpactSurface? AdditionalSurface { get; }
bool IsSuppressed { get; }
```

## Related types

[`IRaycastSource`](/reference/smoke-physics/iraycastsource/), [`IRainImpactSurface`](/reference/smoke-world/irainimpactsurface/)
