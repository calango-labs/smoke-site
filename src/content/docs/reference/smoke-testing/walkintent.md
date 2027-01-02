---
title: "WalkIntent"
description: "What the scripted player wants while walking."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

What the scripted player wants while walking. The default value means to release every control.

```csharp
public readonly struct WalkIntent : IEquatable<WalkIntent>
```

## Constructors

### WalkIntent(Vector3)

```csharp
public WalkIntent(Vector3 Direction)
```

What the scripted player wants while walking. The default value means to release every control.

- `Direction`: Horizontal unit direction to move in, or zero to stand still.

## Properties

### Direction

```csharp
public Vector3 Direction { get; init; }
```

Horizontal unit direction to move in, or zero to stand still.

### IsMoving

```csharp
public bool IsMoving { get; }
```

Whether the player wants to move.

## Operators

```csharp
public static bool operator !=(WalkIntent left, WalkIntent right)
public static bool operator ==(WalkIntent left, WalkIntent right)
```
