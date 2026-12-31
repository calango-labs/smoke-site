---
title: "PointerInput"
description: "Public struct in Smoke.Platform."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/PointerInput.cs)

```csharp
public readonly struct PointerInput : IEquatable<PointerInput>
```

## Constructors

```csharp
public PointerInput(PointerInputKind Kind, float X = 0, float Y = 0, bool IsDown = false)
```

## Properties

```csharp
public PointerInputKind Kind { get; init; }
public float X { get; init; }
public float Y { get; init; }
public bool IsDown { get; init; }
```

## Operators

```csharp
public static bool operator !=(PointerInput left, PointerInput right)
public static bool operator ==(PointerInput left, PointerInput right)
```

## Related types

[`PointerInputKind`](/reference/smoke-platform/pointerinputkind/)
