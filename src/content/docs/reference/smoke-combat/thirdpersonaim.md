---
title: "ThirdPersonAim"
description: "Converges an over-the-shoulder shot on the crosshair."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ThirdPersonAim.cs)

Converges an over-the-shoulder shot on the crosshair. The camera sits beside and behind the weapon, so firing from the muzzle along the camera direction travels parallel to the crosshair ray and misses the point under it by the shoulder offset at every range. Following the common third-person pattern (Unreal's ShooterGame `GetCameraDamageStartLocation` and Lyra's `CameraTowardsFocus` targeting), the crosshair ray starts at the shooter's depth along the camera direction, so nothing between the camera and the shooter is targeted, and the shot then leaves the muzzle toward the point that ray finds. The bullet trace stays from the muzzle, so cover in front of the weapon still stops it even when the camera sees past.

```csharp
public static class ThirdPersonAim
```

## Methods

### ConvergeOnCrosshair(Vector3, Vector3, Vector3, float, IRaycastSource, CharacterController?, CollisionLayer, float)

```csharp
public static ConvergedAim ConvergeOnCrosshair(Vector3 cameraEye, Vector3 cameraForward, Vector3 muzzle, float rangeMeters, IRaycastSource physicsWorld, CharacterController? shooter, CollisionLayer raycastMask, float minConvergenceMeters)
```

- `cameraEye`: Eye of the camera the player sees, after recoil kick, shake and collision.
- `cameraForward`: Direction through the screen centre of that camera.
- `muzzle`: World position the shot leaves from.
- `rangeMeters`: Weapon range; the crosshair ray extends this far past the shooter's depth.

## Related types

[`ConvergedAim`](/reference/smoke-combat/convergedaim/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`IRaycastSource`](/reference/smoke-physics/iraycastsource/)
