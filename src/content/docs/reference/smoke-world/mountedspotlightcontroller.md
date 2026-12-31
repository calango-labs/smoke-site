---
title: "MountedSpotlightController"
description: "Zero-allocation controller that stabilizes a body-mounted spotlight (e.g."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/MountedSpotlightController.cs)

Zero-allocation controller that stabilizes a body-mounted spotlight (e.g. belt flashlight) against locomotion oscillation while optionally converging the beam angle toward a world aim point within physical limits. The emission origin always remains anchored to the presented physical socket.

```csharp
public struct MountedSpotlightController
```

## Properties

```csharp
public readonly bool IsInitialized { get; }
public readonly Vector3 CurrentDirection { get; }
public readonly float CurrentAimWeight { get; }
```

## Methods

### Update(Vector3, Vector3, Vector3, bool, bool, bool, Vector3?, float, in MountedSpotlightProfile)

```csharp
public MountedSpotlightPose Update(Vector3 socketOrigin, Vector3 bodyForward, Vector3 bodyUp, bool isEnabled, bool isSuspended, bool isAiming, Vector3? aimTargetWorld, float deltaSeconds, in MountedSpotlightProfile profile)
```

Updates the stabilized spotlight pose for the current frame.

- `socketOrigin`: World position of the physical emitter lens socket.
- `bodyForward`: Normalized horizontal/body forward axis (never free-look camera forward).
- `bodyUp`: Normalized up axis (typically `UnitY`).
- `isEnabled`: Whether the user switched the light on.
- `isSuspended`: When true (e.g. driving inside a cab), suppresses emission without losing initialization.
- `isAiming`: Whether the carrier is aiming a weapon or looking down sights.
- `aimTargetWorld`: Optional world point under the crosshair used for beam convergence.
- `deltaSeconds`: Frame delta time in seconds.
- `profile`: Physical tilt, clamp, and damping parameters.

Signatures without a description:

```csharp
public void Reset()
```

## Related types

[`MountedSpotlightPose`](/reference/smoke-world/mountedspotlightpose/), [`MountedSpotlightProfile`](/reference/smoke-world/mountedspotlightprofile/)
