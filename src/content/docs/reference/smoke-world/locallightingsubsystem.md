---
title: "LocalLightingSubsystem"
description: "Collects contributor lights in order up to the configured capacity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/LocalLightingModule.cs)

Collects contributor lights in order up to the configured capacity.

```csharp
public sealed class LocalLightingSubsystem : LocalLightingPresenter, IDisposable, IAsyncDisposable, IRenderSubsystem
```

## Constructors

### LocalLightingSubsystem(int)

```csharp
public LocalLightingSubsystem(int maxLights = 4)
```

Collects contributor lights in order up to the configured capacity.

## Properties

```csharp
public int MaxLights { get; }
```

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

Signatures without a description:

```csharp
public override void Submit(IViewportRenderer renderer, Vector3 cameraEye = default, float renderDeltaSeconds = 0)
```

## Inherited members

- From [`LocalLightingPresenter`](/reference/smoke-world/locallightingpresenter/): `OnRender`, `ExecutionOrder`
- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`LocalLightingPresenter`](/reference/smoke-world/locallightingpresenter/)
