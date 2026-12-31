---
title: "AudioCueSubsystem"
description: "Delivers fixed and variable update cues before the host clears its frame channels."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/AudioCueSubsystem.cs)

Delivers fixed and variable update cues before the host clears its frame channels.

```csharp
public sealed class AudioCueSubsystem : GameSubsystem, IDisposable, IAsyncDisposable
```

## Constructors

```csharp
public AudioCueSubsystem()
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

### OnLateUpdate(in FrameStepContext)

```csharp
protected override void OnLateUpdate(in FrameStepContext frame)
```

Override for work that depends on the frame's final state, such as cameras. Runs once per frame after every OnUpdate, even while paused.

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`FrameStepContext`](/reference/smoke-hosting/framestepcontext/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/)
