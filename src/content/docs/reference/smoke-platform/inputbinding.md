---
title: "InputBinding"
description: "A single keyboard, mouse, or gamepad binding for an InputActionMap<TAction> action."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Platform`](/reference/smoke-platform/), assembly `Smoke.Platform`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Platform/InputBinding.cs)

A single keyboard, mouse, or gamepad binding for an [`InputActionMap<TAction>`](/reference/smoke-platform/inputactionmap-1/) action.

```csharp
public readonly struct InputBinding : IEquatable<InputBinding>
```

## Fields

```csharp
public const float DefaultAxisThreshold = 0.5
```

## Properties

```csharp
public InputBindingKind Kind { get; }
public int Code { get; }
public sbyte AxisDirection { get; }
public bool Inverted { get; }
public float Threshold { get; }
public static InputBinding None { get; }
public InputDeviceKind DeviceKind { get; }
public KeyCode Key { get; }
public MouseButton MouseButton { get; }
public GamepadButton GamepadButton { get; }
public GamepadAxis GamepadAxis { get; }
```

## Methods

### FormatDisplayLabel()

```csharp
public string FormatDisplayLabel()
```

Formats this binding as a concise uppercase display label for runtime HUD and menu fonts without reflection.

### TryCaptureFromEvent(in InputEvent, out InputBinding, float)

```csharp
public static bool TryCaptureFromEvent(in InputEvent input, out InputBinding binding, float axisCaptureThreshold = 0.65)
```

Captures a new binding from a press or axis deflection event, ignoring Escape, repeats, releases, focus, and pointer motion.

### ToToken()

```csharp
public string ToToken()
```

Formats this binding into a reflection-free, AOT-safe token string.

### TryParseToken(ReadOnlySpan&lt;char>, out InputBinding)

```csharp
public static bool TryParseToken(ReadOnlySpan<char> token, out InputBinding binding)
```

Parses a binding token without runtime reflection or enum metadata.

Signatures without a description:

```csharp
public static InputBinding FromKey(KeyCode key)
public static InputBinding FromMouseButton(MouseButton button)
public static InputBinding FromGamepadButton(GamepadButton button)
public static InputBinding FromGamepadAxisPositive(GamepadAxis axis, float threshold = 0.5, bool inverted = false)
public static InputBinding FromGamepadAxisNegative(GamepadAxis axis, float threshold = 0.5, bool inverted = false)
public static InputBinding FromGamepadAxis(GamepadAxis axis, bool inverted = false, float threshold = 0.5)
public static bool TryParseGamepadButton(ReadOnlySpan<char> name, out GamepadButton button)
public static bool TryParseGamepadAxis(ReadOnlySpan<char> name, out GamepadAxis axis)
```

## Operators

```csharp
public static bool operator !=(InputBinding left, InputBinding right)
public static bool operator ==(InputBinding left, InputBinding right)
```

## Related types

[`GamepadAxis`](/reference/smoke-platform/gamepadaxis/), [`GamepadButton`](/reference/smoke-platform/gamepadbutton/), [`InputBindingKind`](/reference/smoke-platform/inputbindingkind/), [`InputDeviceKind`](/reference/smoke-platform/inputdevicekind/), [`InputEvent`](/reference/smoke-platform/inputevent/), [`KeyCode`](/reference/smoke-platform/keycode/), [`MouseButton`](/reference/smoke-platform/mousebutton/)
