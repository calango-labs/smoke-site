---
title: "HoldTrigger"
description: "Triggers once per continuous hold that reaches the supplied duration."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Input`](/reference/smoke-input/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Input/HoldTrigger.cs)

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
