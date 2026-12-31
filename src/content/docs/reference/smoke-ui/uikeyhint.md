---
title: "UIKeyHint"
description: "A measured key cap followed by a description."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UIScreen.Controls.cs)

A measured key cap followed by a description. Empty slots retain their grid position.

```csharp
public readonly struct UIKeyHint
```

## Methods

```csharp
public void Set(ReadOnlySpan<char> key, string description)
public void Clear()
```

## Operators

```csharp
public static implicit operator UIElement(UIKeyHint hint)
```

## Related types

[`UIElement`](/reference/smoke-ui/uielement/)
