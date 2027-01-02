---
title: "DebugLayers"
description: "What DebugViews draws."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Debugging`](/reference/smoke-debugging/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Debugging/DebugViews.cs)

What [`DebugViews`](/reference/smoke-debugging/debugviews/) draws. Combine any.

```csharp
[Flags]
public enum DebugLayers
```

## Values

- `None = 0`
- `Colliders = 1`: Collision shapes: fixed in orange, moving in green, characters in cyan, triggers in purple, meshes in blue.
- `Contacts = 2`: Points where rigid bodies touch, with the direction of the push, in red. Seen through walls.
- `NavigationMesh = 4`: Walkable polygons in teal, with their outer borders in white.
- `Paths = 8`: Planned paths in yellow. Seen through walls.
- `SightCones = 16`: The flat outline of what each observer can see, in pink.
- `HearingRanges = 32`: The distance at which each listener hears, in light blue.
- `Stimuli = 64`: Recent sounds, sights and smells, fading over [`DebugViews.StimulusSeconds`](/reference/smoke-debugging/debugviews/).
- `All = Colliders | Contacts | NavigationMesh | Paths | SightCones | HearingRanges | Stimuli`
