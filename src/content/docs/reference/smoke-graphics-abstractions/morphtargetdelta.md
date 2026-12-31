---
title: "MorphTargetDelta"
description: "Per-vertex displacement deltas for a single morph target in bind space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MorphTargetData.cs)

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
