---
title: "TriggerVolumeDefinition"
description: "Immutable definition of an axis-aligned trigger volume evaluated via WorldVolume."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/WorldSequenceRunner.cs)

Immutable definition of an axis-aligned trigger volume evaluated via [`WorldVolume`](/reference/smoke-world/worldvolume/).

```csharp
public readonly struct TriggerVolumeDefinition : IEquatable<TriggerVolumeDefinition>
```

## Constructors

### TriggerVolumeDefinition(int, Vector3, Vector3, float, bool, long, int, int)

```csharp
public TriggerVolumeDefinition(int TriggerId, Vector3 Center, Vector3 Size, float ReachBelow = 0, bool OneShot = false, long CooldownMicroseconds = 0, int ConditionId = 0, int OwnerTag = 0)
```

Immutable definition of an axis-aligned trigger volume evaluated via [`WorldVolume`](/reference/smoke-world/worldvolume/).

## Properties

```csharp
public int TriggerId { get; init; }
public Vector3 Center { get; init; }
public Vector3 Size { get; init; }
public float ReachBelow { get; init; }
public bool OneShot { get; init; }
public long CooldownMicroseconds { get; init; }
public int ConditionId { get; init; }
public int OwnerTag { get; init; }
```

## Operators

```csharp
public static bool operator !=(TriggerVolumeDefinition left, TriggerVolumeDefinition right)
public static bool operator ==(TriggerVolumeDefinition left, TriggerVolumeDefinition right)
```
