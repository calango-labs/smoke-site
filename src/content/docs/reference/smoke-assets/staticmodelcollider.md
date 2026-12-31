---
title: "StaticModelCollider"
description: "Oriented COL_* box in the model's own space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/StaticModelAsset.cs)

Oriented `COL_*` box in the model's own space.

```csharp
public readonly struct StaticModelCollider : IEquatable<StaticModelCollider>
```

## Constructors

### StaticModelCollider(Vector3, Vector3, Quaternion)

```csharp
public StaticModelCollider(Vector3 Center, Vector3 Size, Quaternion Orientation)
```

Oriented `COL_*` box in the model's own space.

## Properties

```csharp
public Vector3 Center { get; init; }
public Vector3 Size { get; init; }
public Quaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(StaticModelCollider left, StaticModelCollider right)
public static bool operator ==(StaticModelCollider left, StaticModelCollider right)
```
