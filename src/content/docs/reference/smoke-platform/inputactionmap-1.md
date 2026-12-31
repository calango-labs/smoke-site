---
title: "InputActionMap<TAction>"
description: "Allocation-free action map binding keyboard, mouse button, gamepad button, and gamepad axis inputs to typed TAction actions with multi-binding support, runtime remapping, 1D/2D unit-disk queries, and focus-loss clearing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/InputActionMap.cs)

Allocation-free action map binding keyboard, mouse button, gamepad button, and gamepad axis inputs to typed `TAction` actions with multi-binding support, runtime remapping, 1D/2D unit-disk queries, and focus-loss clearing.

```csharp
public sealed class InputActionMap<TAction> where TAction : struct, Enum
```

## Constructors

```csharp
public InputActionMap(KeyboardState? keyboard = null, GamepadState? gamepad = null)
```

## Properties

```csharp
public KeyboardState Keyboard { get; }
public GamepadState Gamepad { get; }
public InputDeviceKind ActiveDevice { get; }
```

## Methods

### ObserveDevice(in InputEvent)

```csharp
public void ObserveDevice(in InputEvent input)
```

Updates [`InputActionMap.ActiveDevice`](/reference/smoke-platform/inputactionmap-1/) from an input event without modifying action states (e.g. while a modal menu is open).

### ProcessMouseAndFocus(in InputEvent)

```csharp
public void ProcessMouseAndFocus(in InputEvent input)
```

Tracks mouse button transitions, focus loss, and [`InputActionMap.ActiveDevice`](/reference/smoke-platform/inputactionmap-1/) from an [`InputEvent`](/reference/smoke-platform/inputevent/) without mutating [`InputActionMap.Keyboard`](/reference/smoke-platform/inputactionmap-1/) or [`InputActionMap.Gamepad`](/reference/smoke-platform/inputactionmap-1/). Pair with [`InputActionMap.EvaluateFromSnapshots`](/reference/smoke-platform/inputactionmap-1/) when the host owns keyboard/gamepad snapshots.

### EvaluateFromSnapshots(KeyboardState, GamepadState)

```csharp
public void EvaluateFromSnapshots(KeyboardState keyboard, GamepadState gamepad)
```

Recomputes all digital action states and single-frame edges against externally managed `keyboard` and `gamepad` snapshots without allocating.

### SyncState()

```csharp
public void SyncState()
```

Re-evaluates digital edge flags when underlying [`InputActionMap.Keyboard`](/reference/smoke-platform/inputactionmap-1/) or [`InputActionMap.Gamepad`](/reference/smoke-platform/inputactionmap-1/) states are updated directly.

### EndStep()

```csharp
public void EndStep()
```

Ends one fixed game step. Presses and releases are consumed, so a later step of the same frame does not act on them again. A game that runs several fixed steps per rendered frame calls this after each step and [`InputActionMap.EndFrame`](/reference/smoke-platform/inputactionmap-1/) once per frame.

### EndFrame(int)

```csharp
public void EndFrame(int stepsRun)
```

Ends a rendered frame that ran `stepsRun` fixed game steps, each already ended with [`InputActionMap.EndStep`](/reference/smoke-platform/inputactionmap-1/). A frame that ran none, on a display faster than the step rate, keeps its presses and releases for the next step instead of losing them.

### IsMouseActionDown(TAction)

```csharp
public bool IsMouseActionDown(TAction action)
```

Returns whether any mouse-button binding on `action` is currently held.

### ReadAxis(TAction)

```csharp
public float ReadAxis(TAction action)
```

Reads a 1D axis in `[-1, 1]`, taking the maximum positive and negative contributions across all bindings.

### ReadAxis(TAction, KeyboardState, GamepadState)

```csharp
public float ReadAxis(TAction action, KeyboardState keyboard, GamepadState gamepad)
```

Reads a 1D axis in `[-1, 1]` against externally managed `keyboard` and `gamepad` snapshots.

### ReadAxis(TAction, TAction)

```csharp
public float ReadAxis(TAction positiveAction, TAction negativeAction)
```

Combines separate positive and negative actions into a clamped 1D axis in `[-1, 1]`.

### ReadAxis(TAction, TAction, KeyboardState, GamepadState)

```csharp
public float ReadAxis(TAction positiveAction, TAction negativeAction, KeyboardState keyboard, GamepadState gamepad)
```

Combines separate positive and negative actions into a clamped 1D axis in `[-1, 1]` against external snapshots.

### ReadVector2(TAction, TAction)

```csharp
public Vector2 ReadVector2(TAction xAxisAction, TAction yAxisAction)
```

Reads two axis actions and clamps their combined vector onto the unit disk.

### ReadVector2(TAction, TAction, KeyboardState, GamepadState)

```csharp
public Vector2 ReadVector2(TAction xAxisAction, TAction yAxisAction, KeyboardState keyboard, GamepadState gamepad)
```

Reads two axis actions against external snapshots and clamps their combined vector onto the unit disk.

### ReadVector2(TAction, TAction, TAction, TAction)

```csharp
public Vector2 ReadVector2(TAction positiveX, TAction negativeX, TAction positiveY, TAction negativeY)
```

Reads four directional actions (e.g., WASD + analog stick) and clamps their combined vector onto the unit disk.

### ReadVector2(TAction, TAction, TAction, TAction, KeyboardState, GamepadState)

```csharp
public Vector2 ReadVector2(TAction positiveX, TAction negativeX, TAction positiveY, TAction negativeY, KeyboardState keyboard, GamepadState gamepad)
```

Reads four directional actions against external snapshots and clamps their combined vector onto the unit disk.

Signatures without a description:

```csharp
public void AddDefaultBinding(TAction action, InputBinding binding)
public void BindDefaults(TAction action, params ReadOnlySpan<InputBinding> bindings)
public void AddBinding(TAction action, InputBinding binding)
public void SetBinding(TAction action, InputBinding binding, int slotIndex = 0)
public void SetBindings(TAction action, ReadOnlySpan<InputBinding> bindings)
public void ClearBindings(TAction action)
public void ClearAllBindings()
public void ResetDefaults()
public void ResetDefaults(TAction action)
public ReadOnlySpan<InputBinding> GetBindings(TAction action)
public ReadOnlySpan<InputBinding> GetDefaultBindings(TAction action)
public InputBinding GetPrimaryBinding(TAction action, InputDeviceKind preferredDevice)
public InputBinding GetPrimaryBinding(TAction action)
public void Process(in InputEvent input)
public void EndFrame()
public void Clear()
public bool IsDown(TAction action)
public bool WasPressed(TAction action)
public bool WasReleased(TAction action)
public bool IsMouseButtonDown(MouseButton button)
public bool WasMouseButtonPressed(MouseButton button)
public bool WasMouseButtonReleased(MouseButton button)
```

## Related types

[`GamepadState`](/reference/smoke-platform/gamepadstate/), [`InputBinding`](/reference/smoke-platform/inputbinding/), [`InputDeviceKind`](/reference/smoke-platform/inputdevicekind/), [`InputEvent`](/reference/smoke-platform/inputevent/), [`KeyboardState`](/reference/smoke-platform/keyboardstate/), [`MouseButton`](/reference/smoke-platform/mousebutton/)
