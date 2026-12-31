---
title: "OverlayBackdropSubsystem"
description: "Smoothly fades IRenderSettings.BackdropBlur during GameHost.RenderFrame based on the registered IOverlayBackdropSource."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/OverlayBackdropSubsystem.cs)

Smoothly fades [`IRenderSettings.BackdropBlur`](/reference/smoke-graphics-abstractions/irendersettings/) during [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/) based on the registered [`IOverlayBackdropSource`](/reference/smoke-ui/ioverlaybackdropsource/).

```csharp
public sealed class OverlayBackdropSubsystem : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

```csharp
public OverlayBackdropSubsystem()
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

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

[`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/)
