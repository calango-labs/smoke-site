---
title: "ScriptedPlayer<TGame>"
description: "Walks and drives a headless game to a destination by using only player input."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/ScriptedPlayer.cs)

Walks and drives a headless game to a destination by using only player input.

```csharp
public sealed class ScriptedPlayer<TGame> where TGame : Game
```

The game says where the player is and turns an intention into keys, mouse or gamepad, so the controls and the camera can be any. The player goes around obstacles, also those placed after the script was written. When it cannot arrive it throws a [`SimulationExpectationException`](/reference/smoke-testing/simulationexpectationexception/) that says where it was, what was near and why it stopped. Run it on the thread that steps `session`.

## Constructors

### ScriptedPlayer(GameTestSession&lt;TGame>)

```csharp
public ScriptedPlayer(GameTestSession<TGame> session)
```

Walks and drives a headless game to a destination by using only player input.

The game says where the player is and turns an intention into keys, mouse or gamepad, so the controls and the camera can be any. The player goes around obstacles, also those placed after the script was written. When it cannot arrive it throws a [`SimulationExpectationException`](/reference/smoke-testing/simulationexpectationexception/) that says where it was, what was near and why it stopped. Run it on the thread that steps `session`.

## Properties

### Walk

```csharp
public WalkControls<TGame>? Walk { get; init; }
```

How to walk in this game. Needed by [`ScriptedPlayer.WalkTo`](/reference/smoke-testing/scriptedplayer-1/).

### Drive

```csharp
public DriveControls<TGame>? Drive { get; init; }
```

How to drive in this game. Needed by [`ScriptedPlayer.DriveTo`](/reference/smoke-testing/scriptedplayer-1/).

## Methods

### WalkTo(Vector3, float, float, Func&lt;TGame, bool>?)

```csharp
public bool WalkTo(Vector3 destination, float arriveDistance = 0.5, float maxSeconds = 60, Func<TGame, bool>? until = null)
```

Walks until the body is within `arriveDistance` of the destination.

- `destination`: A point on the ground.
- `arriveDistance`: Horizontal distance that counts as arrived.
- `maxSeconds`: Simulated time allowed.
- `until`: Ends the walk early when it returns true, for example because an enemy came close.
- Returns: True on arrival, or false when `until` ended the walk.
- Throws [`SimulationExpectationException`](/reference/smoke-testing/simulationexpectationexception/): There is no way, the player is stuck or the time is over.

### DriveTo(Vector3, ReadOnlySpan&lt;Vector3>, float, float, Func&lt;TGame, bool>?)

```csharp
public bool DriveTo(Vector3 destination, ReadOnlySpan<Vector3> route = default, float arriveDistance = 2, float maxSeconds = 120, Func<TGame, bool>? until = null)
```

Drives along the route and stops within `arriveDistance` of the destination.

- `destination`: A point on the ground.
- `route`: Points to pass by on the way, such as the middle of a lane or the nodes of a [`VehicleRoutePlan`](/reference/smoke-navigation/vehiclerouteplan/). The player leaves the line to go around obstacles and comes back.
- `arriveDistance`: Horizontal distance that counts as arrived.
- `maxSeconds`: Simulated time allowed.
- `until`: Ends the drive early when it returns true.
- Returns: True when the vehicle stands at the destination, or false when `until` ended the drive.
- Throws [`SimulationExpectationException`](/reference/smoke-testing/simulationexpectationexception/): There is no way, the vehicle is stuck or the time is over.
