---
title: "CookedColliderBox"
description: "Serializable world-space collider box on a cooked region entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Serializable world-space collider box on a cooked region entity.

```csharp
public sealed record CookedColliderBox : IEquatable<CookedColliderBox>
```

## Constructors

### CookedColliderBox(SceneVector, SceneVector, SceneQuaternion)

```csharp
public CookedColliderBox(SceneVector Center, SceneVector Size, SceneQuaternion Orientation)
```

Serializable world-space collider box on a cooked region entity.

## Properties

```csharp
public SceneVector Center { get; init; }
public SceneVector Size { get; init; }
public SceneQuaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(CookedColliderBox? left, CookedColliderBox? right)
public static bool operator ==(CookedColliderBox? left, CookedColliderBox? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/), [`SceneQuaternion`](/reference/smoke-assets-world/scenequaternion/)
