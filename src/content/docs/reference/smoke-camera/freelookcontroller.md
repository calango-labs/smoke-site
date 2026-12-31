---
title: "FreeLookController"
description: "Orbits independently of the movement yaw and eases back when released."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/FreeLookController.cs)

Orbits independently of the movement yaw and eases back when released.

```csharp
public sealed class FreeLookController
```

## Constructors

### FreeLookController(ThirdPersonCameraBase)

```csharp
public FreeLookController(ThirdPersonCameraBase camera)
```

Orbits independently of the movement yaw and eases back when released.

## Properties

### MovementYaw

```csharp
public float MovementYaw { get; }
```

Yaw that steers movement and facing: the camera yaw, or the anchor while free look holds it.

## Methods

### Update(bool)

```csharp
public void Update(bool held)
```

Starts or ends free look from the caller's resolved command.

### UpdateCamera(float)

```csharp
public void UpdateCamera(float renderDt)
```

Limits the camera's swing while held and eases it back behind the character after release.

## Related types

[`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/)
