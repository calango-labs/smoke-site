---
title: "LocalLightingPresenter"
description: "One provider for normal rendering and explicit refreshes such as loading a save."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/LocalLightingModule.cs)

One provider for normal rendering and explicit refreshes such as loading a save.

```csharp
public abstract class LocalLightingPresenter : GameSubsystem, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

```csharp
protected LocalLightingPresenter()
```

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Lower values run earlier in every phase. Ties preserve registration order.

## Methods

### OnRegisterServices(GameServiceRegistry)

```csharp
protected override sealed void OnRegisterServices(GameServiceRegistry services)
```

Publish borrowed roles of the selected subsystem before the registry freezes. Resolve dependencies and acquire disposable resources in OnInitialize instead.

Signatures without a description:

```csharp
public void OnRender(in RenderStepContext context)
public abstract void Submit(IViewportRenderer renderer, Vector3 cameraEye = default, float renderDeltaSeconds = 0)
```

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `OnInitialize`, `OnInitializeAsync`, `OnFixedUpdate`, `OnUpdate`, `OnLateUpdate`, `OnShutdown`, `OnShutdownAsync`, `Dispose`, `DisposeAsync`, `IsEnabled`, `Context`, `Services`, `Events`, `Clock`

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/)
