---
title: "StageTransitionRequestStatus"
description: "Result of requesting a stage transition."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageTransitionCoordinator.cs)

Result of requesting a stage transition.

```csharp
public enum StageTransitionRequestStatus : byte
```

## Values

- `Accepted = 0`
- `AlreadyPending = 1`
- `RejectedInvalidTransition = 2`
- `RejectedConcurrent = 3`
- `AlreadyInTarget = 4`
