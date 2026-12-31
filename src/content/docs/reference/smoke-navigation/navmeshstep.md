---
title: "NavMeshStep"
description: "Next leg of a planned route: a ground waypoint or the start of an off-mesh link (NavMeshStep.LinkEnd is where it lands)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshArea.cs)

Next leg of a planned route: a ground waypoint or the start of an off-mesh link ([`NavMeshStep.LinkEnd`](/reference/smoke-navigation/navmeshstep/) is where it lands).

```csharp
public readonly struct NavMeshStep : IEquatable<NavMeshStep>
```

## Constructors

### NavMeshStep(Vector3, bool, Vector3)

```csharp
public NavMeshStep(Vector3 Position, bool IsOffMeshLink, Vector3 LinkEnd)
```

Next leg of a planned route: a ground waypoint or the start of an off-mesh link ([`NavMeshStep.LinkEnd`](/reference/smoke-navigation/navmeshstep/) is where it lands).

## Properties

```csharp
public Vector3 Position { get; init; }
public bool IsOffMeshLink { get; init; }
public Vector3 LinkEnd { get; init; }
```

## Operators

```csharp
public static bool operator !=(NavMeshStep left, NavMeshStep right)
public static bool operator ==(NavMeshStep left, NavMeshStep right)
```
