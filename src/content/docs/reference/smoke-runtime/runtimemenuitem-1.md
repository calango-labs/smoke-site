---
title: "RuntimeMenuItem<TAction>"
description: "A selectable menu label and its application-defined action."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/RuntimeMenuPage.cs)

A selectable menu label and its application-defined action.

```csharp
public readonly struct RuntimeMenuItem<TAction> : IEquatable<RuntimeMenuItem<TAction>> where TAction : struct, Enum
```

## Constructors

### RuntimeMenuItem(string, TAction, string?)

```csharp
public RuntimeMenuItem(string Label, TAction Action, string? Value = null)
```

A selectable menu label and its application-defined action.

## Properties

```csharp
public string Label { get; init; }
public TAction Action { get; init; }
public string? Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(RuntimeMenuItem<TAction> left, RuntimeMenuItem<TAction> right)
public static bool operator ==(RuntimeMenuItem<TAction> left, RuntimeMenuItem<TAction> right)
```
