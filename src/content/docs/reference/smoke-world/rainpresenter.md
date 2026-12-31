---
title: "RainPresenter"
description: "Streams RainPresentation particles during GameHost.RenderFrame driven automatically by the registered IWeatherState."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainPresentationSubsystem.cs)

Streams [`RainPresentation`](/reference/smoke-world/rainpresentation/) particles during [`GameHost.RenderFrame`](/reference/smoke-hosting/gamehost/) driven automatically by the registered [`IWeatherState`](/reference/smoke-world/iweatherstate/).

```csharp
public abstract class RainPresenter : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem, IRendererResourceOwner
```

## Constructors

```csharp
protected RainPresenter()
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

## Methods

### OnShutdown()

```csharp
protected override void OnShutdown()
```

Override to release resources. Runs once, in reverse initialization order, and also after a failed [`GameSubsystem.OnInitialize`](/reference/smoke-hosting/gamesubsystem/).

Signatures without a description:

```csharp
public abstract void OnRender(in RenderStepContext context)
public abstract void ReleaseRendererResources()
```

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `OnRegisterServices`, `OnInitialize`, `OnInitializeAsync`, `OnFixedUpdate`, `OnUpdate`, `OnLateUpdate`, `OnShutdownAsync`, `Dispose`, `DisposeAsync`, `IsEnabled`, `Context`, `Services`, `Events`, `Clock`

## Related types

[`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`IRendererResourceOwner`](/reference/smoke-hosting/irendererresourceowner/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/)
