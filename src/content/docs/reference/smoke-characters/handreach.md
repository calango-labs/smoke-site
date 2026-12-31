---
title: "HandReach"
description: "Radial limits around a joint, expressed in the same space as the requested hand position."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/HeldObjectReach.cs)

Radial limits around a joint, expressed in the same space as the requested hand position.

```csharp
public readonly struct HandReach : IEquatable<HandReach>
```

## Constructors

### HandReach(Vector3, float, float)

```csharp
public HandReach(Vector3 Center, float Minimum, float Maximum)
```

Radial limits around a joint, expressed in the same space as the requested hand position.

## Properties

```csharp
public Vector3 Center { get; init; }
public float Minimum { get; init; }
public float Maximum { get; init; }
```

## Operators

```csharp
public static bool operator !=(HandReach left, HandReach right)
public static bool operator ==(HandReach left, HandReach right)
```
