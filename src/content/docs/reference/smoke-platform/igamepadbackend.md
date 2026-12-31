---
title: "IGamepadBackend"
description: "Platform gamepad polling and vibration backend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/Gamepad.cs)

Platform gamepad polling and vibration backend.

```csharp
public interface IGamepadBackend : IDisposable
```

## Methods

```csharp
GamepadRawSnapshot Poll()
void SetVibration(float leftMotor, float rightMotor)
```

## Related types

[`GamepadRawSnapshot`](/reference/smoke-platform/gamepadrawsnapshot/)
