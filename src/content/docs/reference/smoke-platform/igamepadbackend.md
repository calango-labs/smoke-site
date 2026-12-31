---
title: "IGamepadBackend"
description: "Platform gamepad polling and vibration backend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](/source/src/Smoke.Platform/Gamepad.cs)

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
