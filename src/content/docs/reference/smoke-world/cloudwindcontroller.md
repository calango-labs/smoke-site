---
title: "CloudWindController"
description: "Accumulates wind displacement in metres modulo the period of each field."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/CloudWindController.cs)

Accumulates wind displacement in metres modulo the period of each field.

```csharp
public sealed class CloudWindController
```

## Constructors

```csharp
public CloudWindController()
```

## Methods

### Advance(in VolumetricCloudSettings, Vector2, in CloudWindSpeeds, float)

```csharp
public VolumetricCloudDrift Advance(in VolumetricCloudSettings settings, Vector2 wind, in CloudWindSpeeds speeds, float deltaSeconds)
```

Converts a horizontal wind into velocities, including convection in the fine detail.

### Advance(in VolumetricCloudSettings, in VolumetricCloudDrift, float)

```csharp
public VolumetricCloudDrift Advance(in VolumetricCloudSettings settings, in VolumetricCloudDrift velocity, float deltaSeconds)
```

Advects each field independently. XYZ values are metres per second. WindDirection controls shear.

## Related types

[`VolumetricCloudDrift`](/reference/smoke-graphics-abstractions/volumetricclouddrift/), [`VolumetricCloudSettings`](/reference/smoke-graphics-abstractions/volumetriccloudsettings/), [`CloudWindSpeeds`](/reference/smoke-world/cloudwindspeeds/)
