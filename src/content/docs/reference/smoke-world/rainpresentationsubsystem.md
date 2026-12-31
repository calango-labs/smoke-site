---
title: "RainPresentationSubsystem"
description: "Public class in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainPresentationSubsystem.cs)

```csharp
public sealed class RainPresentationSubsystem : RainPresenter, IDisposable, IAsyncDisposable, IRenderSubsystem, IRendererResourceOwner
```

## Constructors

```csharp
public RainPresentationSubsystem(RainOptions options)
```

## Methods

### OnInitialize()

```csharp
protected override void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

Signatures without a description:

```csharp
public override void OnRender(in RenderStepContext context)
public override void ReleaseRendererResources()
```

## Inherited members

- From [`RainPresenter`](/reference/smoke-world/rainpresenter/): `ExecutionOrder`
- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/), [`IRendererResourceOwner`](/reference/smoke-hosting/irendererresourceowner/), [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/), [`RainOptions`](/reference/smoke-world/rainoptions/), [`RainPresenter`](/reference/smoke-world/rainpresenter/)
