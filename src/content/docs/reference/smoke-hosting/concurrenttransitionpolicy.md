---
title: "ConcurrentTransitionPolicy"
description: "Policy when a new transition is requested while another transition is already in progress."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageTransitionCoordinator.cs)

Policy when a new transition is requested while another transition is already in progress.

```csharp
public enum ConcurrentTransitionPolicy : byte
```

## Values

- `Reject = 0`
- `CancelAndReplace = 1`
