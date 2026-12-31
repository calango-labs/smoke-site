---
title: "LightningStrike"
description: "A lightning strike of a rain cell."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/RainCellField.cs)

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
