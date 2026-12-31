---
title: "RigSocketBinding"
description: "Public struct in Smoke.Animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/RigAnimationProfile.cs)

```csharp
public readonly struct RigSocketBinding : IEquatable<RigSocketBinding>
```

## Constructors

```csharp
public RigSocketBinding(string Name, int Joint)
```

## Properties

```csharp
public string Name { get; init; }
public int Joint { get; init; }
```

## Operators

```csharp
public static bool operator !=(RigSocketBinding left, RigSocketBinding right)
public static bool operator ==(RigSocketBinding left, RigSocketBinding right)
```
