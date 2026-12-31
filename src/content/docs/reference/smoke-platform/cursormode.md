---
title: "CursorMode"
description: "Cursor presentation and pointer capture mode for gameplay cameras and UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](/source/src/Smoke.Platform/KeyCode.cs)

Cursor presentation and pointer capture mode for gameplay cameras and UI.

```csharp
public enum CursorMode
```

## Values

- `Normal = 0`: Standard visible OS pointer.
- `Locked = 1`: Hidden pointer locked to the window, emitting relative [`InputEventKind.MouseDelta`](/reference/smoke-platform/inputeventkind/) events.
