---
title: "ConcurrentTransitionPolicy"
description: "Policy when a new transition is requested while another transition is already in progress."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/StageTransitionCoordinator.cs)

Policy when a new transition is requested while another transition is already in progress.

```csharp
public enum ConcurrentTransitionPolicy : byte
```

## Values

- `Reject = 0`
- `CancelAndReplace = 1`
