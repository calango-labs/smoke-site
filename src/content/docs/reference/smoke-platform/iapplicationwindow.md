---
title: "IApplicationWindow"
description: "The application-facing operations of a runtime window."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/InputEvent.cs)

The application-facing operations of a runtime window.

```csharp
public interface IApplicationWindow
```

## Methods

```csharp
void SetTitle(string title)
void SetCursorMode(CursorMode mode)
void SetGamepadVibration(float leftMotor, float rightMotor)
void Resize(int width, int height)
void Close()
(int Width, int Height) GetWindowSize()
(uint Width, uint Height) GetDrawableSize()
```

## Related types

[`CursorMode`](/reference/smoke-platform/cursormode/)
