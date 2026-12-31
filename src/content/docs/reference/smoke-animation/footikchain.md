---
title: "FootIkChain"
description: "Joint indices and knee pole hint for one leg chain solved by FootIkSolver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootIkSolver.cs)

Joint indices and knee pole hint for one leg chain solved by [`FootIkSolver`](/reference/smoke-animation/footiksolver/).

```csharp
public readonly struct FootIkChain : IEquatable<FootIkChain>
```

## Constructors

### FootIkChain(int, int, int, Vector3)

```csharp
public FootIkChain(int ThighJoint, int ShinJoint, int FootJoint, Vector3 KneePoleLocalOffset)
```

Joint indices and knee pole hint for one leg chain solved by [`FootIkSolver`](/reference/smoke-animation/footiksolver/).

## Properties

```csharp
public int ThighJoint { get; init; }
public int ShinJoint { get; init; }
public int FootJoint { get; init; }
public Vector3 KneePoleLocalOffset { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootIkChain left, FootIkChain right)
public static bool operator ==(FootIkChain left, FootIkChain right)
```
