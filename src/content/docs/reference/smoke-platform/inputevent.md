---
title: "InputEvent"
description: "A window input event in window pixel coordinates, or a normalized gamepad event."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/InputEvent.cs)

A window input event in window pixel coordinates, or a normalized gamepad event.

```csharp
public readonly struct InputEvent : IEquatable<InputEvent>
```

[`InputEvent.Code`](/reference/smoke-platform/inputevent/) holds a portable virtual-key code ([`KeyCode`](/reference/smoke-platform/keycode/)) for keys on every platform (letters and digits use their uppercase ASCII values, Escape is 0x1B), a button index for mouse buttons (0 left, 1 right, 2 middle, 3 and 4 extra), a UTF-16 code unit for text, or a [`InputEvent.GamepadButton`](/reference/smoke-platform/inputevent/) / [`InputEvent.GamepadAxis`](/reference/smoke-platform/inputevent/) value for gamepad events. A focus event is down when focus is gained. A position of `MinValue` marks the pointer leaving the window. Window adapters include the pointer position in [`InputEvent.X`](/reference/smoke-platform/inputevent/) and [`InputEvent.Y`](/reference/smoke-platform/inputevent/) on button events. For [`InputEventKind.GamepadAxis`](/reference/smoke-platform/inputeventkind/), [`InputEvent.X`](/reference/smoke-platform/inputevent/) holds the normalized axis value (`[-1, 1]` for sticks, `[0, 1]` for triggers).

## Constructors

### InputEvent(InputEventKind, int, float, float, bool, ModifierKeys, bool)

```csharp
public InputEvent(InputEventKind Kind, int Code = 0, float X = 0, float Y = 0, bool IsDown = false, ModifierKeys Modifiers = ModifierKeys.None, bool IsRepeat = false)
```

A window input event in window pixel coordinates, or a normalized gamepad event.

[`InputEvent.Code`](/reference/smoke-platform/inputevent/) holds a portable virtual-key code ([`KeyCode`](/reference/smoke-platform/keycode/)) for keys on every platform (letters and digits use their uppercase ASCII values, Escape is 0x1B), a button index for mouse buttons (0 left, 1 right, 2 middle, 3 and 4 extra), a UTF-16 code unit for text, or a [`InputEvent.GamepadButton`](/reference/smoke-platform/inputevent/) / [`InputEvent.GamepadAxis`](/reference/smoke-platform/inputevent/) value for gamepad events. A focus event is down when focus is gained. A position of `MinValue` marks the pointer leaving the window. Window adapters include the pointer position in [`InputEvent.X`](/reference/smoke-platform/inputevent/) and [`InputEvent.Y`](/reference/smoke-platform/inputevent/) on button events. For [`InputEventKind.GamepadAxis`](/reference/smoke-platform/inputeventkind/), [`InputEvent.X`](/reference/smoke-platform/inputevent/) holds the normalized axis value (`[-1, 1]` for sticks, `[0, 1]` for triggers).

## Properties

### Key

```csharp
public KeyCode Key { get; }
```

The key. Meaningful only when [`InputEvent.Kind`](/reference/smoke-platform/inputevent/) is [`InputEventKind.Key`](/reference/smoke-platform/inputeventkind/).

### GamepadButton

```csharp
public GamepadButton GamepadButton { get; }
```

The button. Meaningful only for [`InputEventKind.GamepadButton`](/reference/smoke-platform/inputeventkind/) events.

### GamepadAxis

```csharp
public GamepadAxis GamepadAxis { get; }
```

The axis. Meaningful only for [`InputEventKind.GamepadAxis`](/reference/smoke-platform/inputeventkind/) events.

### AxisValue

```csharp
public float AxisValue { get; }
```

The normalized axis value. Meaningful only for [`InputEventKind.GamepadAxis`](/reference/smoke-platform/inputeventkind/) events.

### IsEscapePressed

```csharp
public bool IsEscapePressed { get; }
```

Whether this is an Escape key press, including repeats.

Signatures without a description:

```csharp
public InputEventKind Kind { get; init; }
public int Code { get; init; }
public float X { get; init; }
public float Y { get; init; }
public bool IsDown { get; init; }
public ModifierKeys Modifiers { get; init; }
public bool IsRepeat { get; init; }
```

## Methods

### FromGamepadConnected(bool, int)

```csharp
public static InputEvent FromGamepadConnected(bool connected, int controllerIndex = 0)
```

Creates a gamepad connection event. [`InputEvent.IsDown`](/reference/smoke-platform/inputevent/) tells whether it connected.

### FromGamepadButton(GamepadButton, bool)

```csharp
public static InputEvent FromGamepadButton(GamepadButton button, bool isDown)
```

Creates a gamepad button event.

### FromGamepadAxis(GamepadAxis, float)

```csharp
public static InputEvent FromGamepadAxis(GamepadAxis axis, float value)
```

Creates a gamepad axis event from a value in \[-1, 1\] for sticks or \[0, 1\] for triggers.

### ToPointerInput()

```csharp
public PointerInput? ToPointerInput()
```

Converts pointer movement, the right button, the wheel and loss of focus. Returns null for other events, including the left button.

## Operators

```csharp
public static bool operator !=(InputEvent left, InputEvent right)
public static bool operator ==(InputEvent left, InputEvent right)
```

## Related types

[`GamepadAxis`](/reference/smoke-platform/gamepadaxis/), [`GamepadButton`](/reference/smoke-platform/gamepadbutton/), [`InputEventKind`](/reference/smoke-platform/inputeventkind/), [`KeyCode`](/reference/smoke-platform/keycode/), [`ModifierKeys`](/reference/smoke-platform/modifierkeys/), [`PointerInput`](/reference/smoke-platform/pointerinput/)
