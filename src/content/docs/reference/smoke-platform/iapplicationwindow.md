---
title: "IApplicationWindow"
description: "The application-facing operations of a runtime window."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](/source/src/Smoke.Platform/InputEvent.cs)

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
