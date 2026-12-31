---
title: "VolumetricFogSubsystem"
description: "Draws the volumetric fog when VolumetricFogSubsystem.Visible, thicker under rain, under an overcast regime and in the morning mist."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/VolumetricFogWeather.cs)

Draws the volumetric fog when [`VolumetricFogSubsystem.Visible`](/reference/smoke-world/volumetricfogsubsystem/), thicker under rain, under an overcast regime and in the morning mist. Renderers without [`IVolumetricFogRenderer`](/reference/smoke-graphics-abstractions/ivolumetricfogrenderer/) are left alone.

```csharp
public sealed class VolumetricFogSubsystem : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

```csharp
public VolumetricFogSubsystem(VolumetricFogProfile profile)
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Runs with the other atmosphere subsystems, after the weather has advanced.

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

[`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/), [`VolumetricFogProfile`](/reference/smoke-world/volumetricfogprofile/)
