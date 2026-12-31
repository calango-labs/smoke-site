---
title: "KeyboardState"
description: "Allocation-free keyboard state tracker with held, edge-triggered pressed/released, axis queries, and focus-loss reset."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/KeyCode.cs)

Allocation-free keyboard state tracker with held, edge-triggered pressed/released, axis queries, and focus-loss reset.

```csharp
public sealed class KeyboardState
```

## Constructors

```csharp
public KeyboardState()
```

## Properties

### WasAnyPressed

```csharp
public bool WasAnyPressed { get; }
```

Whether any key was newly pressed since the last [`KeyboardState.EndFrame`](/reference/smoke-platform/keyboardstate/).

### IsShiftDown

```csharp
public bool IsShiftDown { get; }
```

Whether either Shift key is held.

## Methods

### Process(in InputEvent)

```csharp
public void Process(in InputEvent input)
```

Applies a window event. Losing focus releases every key. Other events that are not key events are ignored.

### IsDown(KeyCode)

```csharp
public bool IsDown(KeyCode key)
```

Whether `key` is held.

### WasPressed(KeyCode)

```csharp
public bool WasPressed(KeyCode key)
```

Whether `key` was newly pressed since the last [`KeyboardState.EndFrame`](/reference/smoke-platform/keyboardstate/). Key repeat does not count.

### WasReleased(KeyCode)

```csharp
public bool WasReleased(KeyCode key)
```

Whether `key` was released since the last [`KeyboardState.EndFrame`](/reference/smoke-platform/keyboardstate/).

### Axis(KeyCode, KeyCode)

```csharp
public float Axis(KeyCode positive, KeyCode negative)
```

Returns 1 while only `positive` is held, -1 while only `negative` is held, and 0 otherwise.

### EndFrame()

```csharp
public void EndFrame()
```

Clears per-frame edge flags after the application consumes them.

### Clear()

```csharp
public void Clear()
```

Releases every key and clears the per-frame flags without reporting releases.

## Related types

[`InputEvent`](/reference/smoke-platform/inputevent/), [`KeyCode`](/reference/smoke-platform/keycode/)
