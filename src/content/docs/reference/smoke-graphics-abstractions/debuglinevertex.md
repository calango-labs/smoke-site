---
title: "DebugLineVertex"
description: "3D debug line vertex with world position and packed sRGB color."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/DebugDrawList.cs)

3D debug line vertex with world position and packed sRGB color.

```csharp
public readonly struct DebugLineVertex : IEquatable<DebugLineVertex>
```

## Constructors

### DebugLineVertex(Vector3, UIColorRgba)

```csharp
public DebugLineVertex(Vector3 Position, UIColorRgba Color)
```

3D debug line vertex with world position and packed sRGB color.

## Properties

```csharp
public Vector3 Position { get; init; }
public UIColorRgba Color { get; init; }
```

## Operators

```csharp
public static bool operator !=(DebugLineVertex left, DebugLineVertex right)
public static bool operator ==(DebugLineVertex left, DebugLineVertex right)
```

## Related types

[`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/)
