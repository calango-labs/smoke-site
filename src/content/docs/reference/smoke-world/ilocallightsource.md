---
title: "ILocalLightSource"
description: "Open extension point for contributing dynamic local lights (flashlight, headlights, campfires, street lamps, fire zones) to LocalLightingSubsystem without modifying it."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/LocalLightingModule.cs)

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
