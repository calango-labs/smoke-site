---
title: "SignalSelection"
description: "Resolves the first authored signal in range and the distance to the nearest signal when none match."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Narrative`](/reference/smoke-narrative/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Narrative/SignalSelection.cs)

Resolves the first authored signal in range and the distance to the nearest signal when none match.

```csharp
public static class SignalSelection
```

## Methods

```csharp
public static int Find<TSignal>(ReadOnlySpan<TSignal> signals, float value, float tolerance, Func<TSignal, float> frequency, out float distance)
```
