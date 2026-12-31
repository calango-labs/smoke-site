---
title: "StepCadence"
description: "Advances a cyclic phase and reports when it crosses a step boundary."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/StepCadence.cs)

Advances a cyclic phase and reports when it crosses a step boundary.

```csharp
public static class StepCadence
```

## Methods

```csharp
public static bool Advance(ref float phase, ref int lastStep, float deltaPhase, float phasePerStep)
```
