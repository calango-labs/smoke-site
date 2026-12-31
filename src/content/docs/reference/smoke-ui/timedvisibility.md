---
title: "TimedVisibility"
description: "Tracks a transient UI element and its fade near expiration."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/TimedVisibility.cs)

Tracks a transient UI element and its fade near expiration.

```csharp
public struct TimedVisibility
```

## Properties

```csharp
public readonly float RemainingSeconds { get; }
public readonly bool IsVisible { get; }
```

## Methods

```csharp
public void Show(float durationSeconds)
public void Step(float deltaSeconds)
public static float Advance(float remaining, float deltaSeconds)
public readonly float Opacity(float fadeSeconds)
```
