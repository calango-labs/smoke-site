---
title: "LightningStrike"
description: "A lightning strike of a rain cell."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/RainCellField.cs)

A lightning strike of a rain cell. `Sequence` counts strikes from 1; 0 means none yet.

```csharp
public readonly struct LightningStrike : IEquatable<LightningStrike>
```

## Constructors

### LightningStrike(Vector3, uint)

```csharp
public LightningStrike(Vector3 Origin, uint Sequence)
```

A lightning strike of a rain cell. `Sequence` counts strikes from 1; 0 means none yet.

## Properties

```csharp
public Vector3 Origin { get; init; }
public uint Sequence { get; init; }
```

## Operators

```csharp
public static bool operator !=(LightningStrike left, LightningStrike right)
public static bool operator ==(LightningStrike left, LightningStrike right)
```
