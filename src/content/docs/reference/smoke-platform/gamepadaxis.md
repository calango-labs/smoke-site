---
title: "GamepadAxis"
description: "Portable gamepad analog axes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/Gamepad.cs)

Portable gamepad analog axes. Sticks use Cartesian Y-up convention (`LeftX`/`RightX` in `[-1, 1]` with `+1` right, `LeftY`/`RightY` in `[-1, 1]` with `+1` up and `-1` down); triggers use `[0, 1]`.

```csharp
public enum GamepadAxis : byte
```

## Values

- `LeftX = 0`
- `LeftY = 1`
- `RightX = 2`
- `RightY = 3`
- `LeftTrigger = 4`
- `RightTrigger = 5`
