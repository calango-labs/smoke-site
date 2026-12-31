---
title: "ILocalLightSource"
description: "Open extension point for contributing dynamic local lights (flashlight, headlights, campfires, street lamps, fire zones) to LocalLightingSubsystem without modifying it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/LocalLightingModule.cs)

Open extension point for contributing dynamic local lights (flashlight, headlights, campfires, street lamps, fire zones) to [`LocalLightingSubsystem`](/reference/smoke-world/locallightingsubsystem/) without modifying it.

```csharp
public interface ILocalLightSource
```

## Methods

```csharp
void CollectLights(in LocalLightCollectionContext context, Span<LocalLight> destination, ref int count)
```

## Related types

[`LocalLight`](/reference/smoke-graphics-abstractions/locallight/), [`LocalLightCollectionContext`](/reference/smoke-world/locallightcollectioncontext/)
