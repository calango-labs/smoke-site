---
title: "HoldTrigger"
description: "Triggers once per continuous hold that reaches the supplied duration."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Input`](/reference/smoke-input/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Input/HoldTrigger.cs)

Triggers once per continuous hold that reaches the supplied duration.

```csharp
public struct HoldTrigger
```

## Properties

```csharp
public readonly float ElapsedSeconds { get; }
```

## Methods

```csharp
public bool Update(bool held, float deltaSeconds, float thresholdSeconds)
```
