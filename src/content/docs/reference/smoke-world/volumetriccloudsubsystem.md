---
title: "VolumetricCloudSubsystem"
description: "Draws the volumetric cloud layer when VolumetricCloudSubsystem.Visible, with the coverage of the regime over the camera and the drift of the surface wind, and a dense cloud builds over each rain cell."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/VolumetricCloudWeather.cs)

Draws the volumetric cloud layer when [`VolumetricCloudSubsystem.Visible`](/reference/smoke-world/volumetriccloudsubsystem/), with the coverage of the regime over the camera and the drift of the surface wind, and a dense cloud builds over each rain cell. Lightning lights the cloud of its cell from inside. The noise is loaded the first time the layer is shown, so a game that never shows it never reads it. This subsystem owns the renderer's cloud effectors and cloud lights, and lights the clouds with the scene light, never weaker than [`VolumetricCloudSkyProfile.LeastLight`](/reference/smoke-world/volumetriccloudskyprofile/). Renderers without [`IVolumetricCloudRenderer`](/reference/smoke-graphics-abstractions/ivolumetriccloudrenderer/) are left alone.

```csharp
public sealed class VolumetricCloudSubsystem : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

### VolumetricCloudSubsystem(VolumetricCloudSkyProfile, VolumetricCloudNoise)

```csharp
public VolumetricCloudSubsystem(VolumetricCloudSkyProfile profile, VolumetricCloudNoise field)
```

Accepts a field prepared during loading, for example by [`CloudField.Generate`](/reference/smoke-world/cloudfield/).

Signatures without a description:

```csharp
public VolumetricCloudSubsystem(VolumetricCloudSkyProfile profile, Func<VolumetricCloudNoise> loadNoise)
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Runs after [`AtmosphereLightingSubsystem`](/reference/smoke-world/atmospherelightingsubsystem/), which sets the sun the clouds are lit by.

Signatures without a description:

```csharp
public bool Visible { get; set; }
```

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

Signatures without a description:

```csharp
public void OnRender(in RenderStepContext context)
```

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`VolumetricCloudNoise`](/reference/smoke-graphics-abstractions/volumetriccloudnoise/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/), [`VolumetricCloudSkyProfile`](/reference/smoke-world/volumetriccloudskyprofile/)
