---
title: "WalkControls<TGame>"
description: "Turns the intention to walk into the input of one game."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayerControls.cs)

Turns the intention to walk into the input of one game.

```csharp
public sealed record WalkControls<TGame> : PlayerControls<TGame>, IEquatable<PlayerControls<TGame>>, IEquatable<WalkControls<TGame>> where TGame : Game
```

## Constructors

```csharp
public WalkControls()
```

## Properties

### Apply

```csharp
public required Action<GameTestSession<TGame>, WalkIntent> Apply { get; init; }
```

Presses, releases and points whatever the game uses to walk. Called once per step.

### Navigation

```csharp
public Func<TGame, NavMeshQuery>? Navigation { get; init; }
```

The navigation mesh to plan on. Without it the player goes straight and around obstacles on level ground.

### Radius

```csharp
public float Radius { get; init; }
```

Radius of the body.

Signatures without a description:

```csharp
protected override Type EqualityContract { get; }
```

## Operators

```csharp
public static bool operator !=(WalkControls<TGame>? left, WalkControls<TGame>? right)
public static bool operator ==(WalkControls<TGame>? left, WalkControls<TGame>? right)
```

## Related types

[`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/), [`WalkIntent`](/reference/smoke-testing/walkintent/)
