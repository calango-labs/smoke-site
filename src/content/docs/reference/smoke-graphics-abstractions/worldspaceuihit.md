---
title: "WorldSpaceUIHit"
description: "Result of intersecting a 3D Ray3 with a WorldSpaceUISurface."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/WorldSpaceUI.cs)

Result of intersecting a 3D [`Ray3`](/reference/smoke-mathematics/ray3/) with a [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/).

```csharp
public readonly struct WorldSpaceUIHit : IEquatable<WorldSpaceUIHit>
```

## Constructors

### WorldSpaceUIHit(Vector3, Vector2, Vector2, float, bool)

```csharp
public WorldSpaceUIHit(Vector3 WorldPoint, Vector2 Uv, Vector2 PixelPosition, float Distance, bool IsFrontFace)
```

Result of intersecting a 3D [`Ray3`](/reference/smoke-mathematics/ray3/) with a [`WorldSpaceUISurface`](/reference/smoke-graphics-abstractions/worldspaceuisurface/).

## Properties

```csharp
public Vector3 WorldPoint { get; init; }
public Vector2 Uv { get; init; }
public Vector2 PixelPosition { get; init; }
public float Distance { get; init; }
public bool IsFrontFace { get; init; }
```

## Operators

```csharp
public static bool operator !=(WorldSpaceUIHit left, WorldSpaceUIHit right)
public static bool operator ==(WorldSpaceUIHit left, WorldSpaceUIHit right)
```
