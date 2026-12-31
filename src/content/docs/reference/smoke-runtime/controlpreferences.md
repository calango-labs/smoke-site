---
title: "ControlPreferences"
description: "Camera sensitivity, Y-axis inversion, gamepad deadzones, and custom action remappings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/ControlPreferences.cs)

Camera sensitivity, Y-axis inversion, gamepad deadzones, and custom action remappings.

```csharp
public sealed class ControlPreferences : IEquatable<ControlPreferences>
```

## Constructors

```csharp
public ControlPreferences(float cameraSensitivity = 1, bool invertY = false, float stickDeadzone = 0.15, float triggerThreshold = 0.12, IReadOnlyList<ControlBindingOverride>? bindingOverrides = null)
```

## Fields

```csharp
public const float MinCameraSensitivity = 0.25
public const float MaxCameraSensitivity = 3
public const float MaxStickDeadzone = 0.5
public const float MaxTriggerThreshold = 0.8
```

## Properties

```csharp
public static ControlPreferences Default { get; }
public float CameraSensitivity { get; }
public bool InvertY { get; }
public float StickDeadzone { get; }
public float TriggerThreshold { get; }
public IReadOnlyList<ControlBindingOverride> BindingOverrides { get; }
public bool IsValid { get; }
```

## Methods

### ApplyTo&lt;TAction>(InputActionMap&lt;TAction>, Func&lt;string, TAction?>)

```csharp
public void ApplyTo<TAction>(InputActionMap<TAction> map, Func<string, TAction?> parseAction) where TAction : struct, Enum
```

Applies deadzone settings and any persisted binding overrides onto `map`.

Signatures without a description:

```csharp
public GamepadDeadzone ToDeadzone()
public ControlPreferences WithCameraSensitivity(float sensitivity)
public ControlPreferences WithInvertY(bool invertY)
public ControlPreferences WithDeadzones(float stickDeadzone, float triggerThreshold)
public ControlPreferences WithBindingOverride(string action, int slot, InputBinding binding)
public ControlPreferences WithoutBindingOverrides()
```

## Operators

```csharp
public static bool operator ==(ControlPreferences? left, ControlPreferences? right)
public static bool operator !=(ControlPreferences? left, ControlPreferences? right)
```

## Related types

[`GamepadDeadzone`](/reference/smoke-platform/gamepaddeadzone/), [`InputBinding`](/reference/smoke-platform/inputbinding/), [`ControlBindingOverride`](/reference/smoke-runtime/controlbindingoverride/)
