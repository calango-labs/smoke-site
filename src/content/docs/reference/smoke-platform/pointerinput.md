---
title: "PointerInput"
description: "Public struct in Smoke.Platform."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](/source/src/Smoke.Platform/PointerInput.cs)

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
