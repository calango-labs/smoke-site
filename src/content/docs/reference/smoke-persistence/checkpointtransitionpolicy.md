---
title: "CheckpointTransitionPolicy"
description: "Policy when a checkpoint capture is requested while a stage transition is in progress."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/CheckpointCoordinator.cs)

Policy when a checkpoint capture is requested while a stage transition is in progress.

```csharp
public enum CheckpointTransitionPolicy : byte
```

## Values

- `RejectDuringTransition = 0`: Reject capture until the transition completes or is cancelled.
- `CaptureStableActive = 1`: Capture the stable active stage and ignore the in-progress transition.
