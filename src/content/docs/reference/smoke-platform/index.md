---
title: Smoke.Platform
description: "Public types in Smoke.Platform: 25."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AnalogAxisStepper`](/reference/smoke-platform/analogaxisstepper/) (struct): Zero-allocation 2D analog stick/axis stepper that converts sustained deflection into discrete grid/menu steps with an initial edge and a configurable repeat interval.
- [`AnalogTriggerLatch`](/reference/smoke-platform/analogtriggerlatch/) (struct): Zero-allocation Schmitt-trigger hysteresis latch for converting an analog axis/trigger into clean digital press edges.
- [`CursorMode`](/reference/smoke-platform/cursormode/) (enum): Cursor presentation and pointer capture mode for gameplay cameras and UI.
- [`DiscreteInputValue`](/reference/smoke-platform/discreteinputvalue/) (class): Moves a configurable input setting through sorted values.
- [`GamepadAxis`](/reference/smoke-platform/gamepadaxis/) (enum): Portable gamepad analog axes.
- [`GamepadButton`](/reference/smoke-platform/gamepadbutton/) (enum): Portable gamepad buttons in standard Xbox-layout naming.
- [`GamepadDeadzone`](/reference/smoke-platform/gamepaddeadzone/) (struct): Radial stick deadzone, trigger threshold, and outer saturation settings for GamepadState.
- [`GamepadRawSnapshot`](/reference/smoke-platform/gamepadrawsnapshot/) (struct): Allocation-free raw snapshot produced by native gamepad backends.
- [`GamepadState`](/reference/smoke-platform/gamepadstate/) (class): Allocation-free gamepad state tracker with button edges, deadzoned radial sticks, trigger thresholds, connection tracking, and focus-loss reset.
- [`IApplicationWindow`](/reference/smoke-platform/iapplicationwindow/) (interface): The application-facing operations of a runtime window.
- [`IGamepadBackend`](/reference/smoke-platform/igamepadbackend/) (interface): Platform gamepad polling and vibration backend.
- [`InputActionMap<TAction>`](/reference/smoke-platform/inputactionmap-1/) (class): Allocation-free action map binding keyboard, mouse button, gamepad button, and gamepad axis inputs to typed TAction actions with multi-binding support, runtime remapping, 1D/2D unit-disk queries, and focus-loss clearing.
- [`InputBinding`](/reference/smoke-platform/inputbinding/) (struct): A single keyboard, mouse, or gamepad binding for an InputActionMap&lt;TAction> action.
- [`InputBindingKind`](/reference/smoke-platform/inputbindingkind/) (enum)
- [`InputDeviceKind`](/reference/smoke-platform/inputdevicekind/) (enum)
- [`InputEvent`](/reference/smoke-platform/inputevent/) (struct): A window input event in window pixel coordinates, or a normalized gamepad event.
- [`InputEventKind`](/reference/smoke-platform/inputeventkind/) (enum)
- [`KeyCode`](/reference/smoke-platform/keycode/) (enum): Portable virtual-key codes shared across Windows, macOS (SDL3), and scripted input.
- [`KeyboardState`](/reference/smoke-platform/keyboardstate/) (class): Allocation-free keyboard state tracker with held, edge-triggered pressed/released, axis queries, and focus-loss reset.
- [`ModifierKeys`](/reference/smoke-platform/modifierkeys/) (enum)
- [`MouseButton`](/reference/smoke-platform/mousebutton/) (enum): Portable mouse button indices aligned with InputEventKind.MouseButton.
- [`OrbitLook`](/reference/smoke-platform/orbitlook/) (struct): Pointer look for an orbit camera: converts pointer movement into yaw and pitch angles and decides when the pointer should be captured.
- [`PointerInput`](/reference/smoke-platform/pointerinput/) (struct)
- [`PointerInputKind`](/reference/smoke-platform/pointerinputkind/) (enum)
- [`PointerMotion`](/reference/smoke-platform/pointermotion/) (class): Platform-neutral relative state for a tracked desktop pointer.
