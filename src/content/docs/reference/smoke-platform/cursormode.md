---
title: "CursorMode"
description: "Cursor presentation and pointer capture mode for gameplay cameras and UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/KeyCode.cs)

Cursor presentation and pointer capture mode for gameplay cameras and UI.

```csharp
public enum CursorMode
```

## Values

- `Normal = 0`: Standard visible OS pointer.
- `Locked = 1`: Hidden pointer locked to the window, emitting relative [`InputEventKind.MouseDelta`](/reference/smoke-platform/inputeventkind/) events.
