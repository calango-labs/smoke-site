---
title: "RainAmbience"
description: "Blends rain gain and occlusion as a listener moves between open air and cover."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/RainAmbience.cs)

Blends rain gain and occlusion as a listener moves between open air and cover.

```csharp
public struct RainAmbience
```

## Methods

### Step(float, float, Vector3, bool, IRaycastSource?)

```csharp
public (float Volume, float Occlusion) Step(float dt, float targetVolume, Vector3 listener, bool covered, IRaycastSource? physics = null)
```

Returns parameters for a looping rain voice. A zero volume permits the caller to release the voice.

## Related types

[`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
