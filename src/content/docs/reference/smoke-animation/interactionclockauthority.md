---
title: "InteractionClockAuthority"
description: "Clock authority policy determining the master duration of a synchronized interaction."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/InteractionSyncCoordinator.cs)

Clock authority policy determining the master duration of a synchronized interaction.

```csharp
public enum InteractionClockAuthority : byte
```

## Values

- `LeaderDuration = 0`: The first registered (leader) participant's duration drives canonical phase.
- `LongestDuration = 1`: The longest active participant's duration drives canonical phase.
- `ExplicitDuration = 2`: An explicit caller-supplied master duration drives canonical phase.
