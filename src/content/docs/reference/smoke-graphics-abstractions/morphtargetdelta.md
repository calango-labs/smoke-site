---
title: "MorphTargetDelta"
description: "Per-vertex displacement deltas for a single morph target in bind space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MorphTargetData.cs)

Per-vertex displacement deltas for a single morph target in bind space.

```csharp
public readonly struct MorphTargetDelta
```

## Constructors

```csharp
public MorphTargetDelta(Vector3 positionDelta, Vector3 normalDelta = default, Vector3 tangentDelta = default)
```

## Fields

```csharp
public readonly float DX
public readonly float DY
public readonly float DZ
public readonly float DNX
public readonly float DNY
public readonly float DNZ
public readonly float DTX
public readonly float DTY
public readonly float DTZ
```

## Properties

```csharp
public bool IsFinite { get; }
public bool HasNormalDelta { get; }
public bool HasTangentDelta { get; }
```
