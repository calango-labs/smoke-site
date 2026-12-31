---
title: "RuntimeMenuBindings"
description: "Single declarative binding table mapping physical keyboard, pointer, and gamepad events to RuntimeMenuInputAction for runtime modal menus."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](/source/src/Smoke.Runtime/RuntimeMenuBindings.cs)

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
