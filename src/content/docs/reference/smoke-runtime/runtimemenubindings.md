---
title: "RuntimeMenuBindings"
description: "Single declarative binding table mapping physical keyboard, pointer, and gamepad events to RuntimeMenuInputAction for runtime modal menus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/RuntimeMenuBindings.cs)

Single declarative binding table mapping physical keyboard, pointer, and gamepad events to [`RuntimeMenuInputAction`](/reference/smoke-runtime/runtimemenuinputaction/) for runtime modal menus.

```csharp
public static class RuntimeMenuBindings
```

## Methods

```csharp
public static bool IsPointerPrimaryButton(in InputEvent input)
public static bool TryResolveAction(in InputEvent input, out RuntimeMenuInputAction action)
```

## Related types

[`InputEvent`](/reference/smoke-platform/inputevent/), [`RuntimeMenuInputAction`](/reference/smoke-runtime/runtimemenuinputaction/)
