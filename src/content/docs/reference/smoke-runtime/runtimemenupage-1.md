---
title: "RuntimeMenuPage<TAction>"
description: "A vertical menu page with optional read-only text, keyboard navigation, and pointer selection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/RuntimeMenuPage.cs)

A vertical menu page with optional read-only text, keyboard navigation, and pointer selection.

```csharp
public sealed class RuntimeMenuPage<TAction> where TAction : struct, Enum
```

## Constructors

### RuntimeMenuPage(string, ReadOnlySpan&lt;RuntimeMenuItem&lt;TAction>>, string, RuntimeMenuStyle?, ReadOnlySpan&lt;string>, TAction?)

```csharp
public RuntimeMenuPage(string title, ReadOnlySpan<RuntimeMenuItem<TAction>> items, string hint = "UP / DOWN   ENTER", RuntimeMenuStyle? style = null, ReadOnlySpan<string> body = default, TAction? escapeAction = null)
```

Labels use the built-in uppercase bitmap font, covering ASCII letters, digits and basic punctuation.

## Methods

### SetValue(TAction, string?)

```csharp
public void SetValue(TAction action, string? value)
```

Updates the value shown beside each row with this action while preserving the selection.

## Related types

[`RuntimeMenuStyle`](/reference/smoke-runtime/runtimemenustyle/)
