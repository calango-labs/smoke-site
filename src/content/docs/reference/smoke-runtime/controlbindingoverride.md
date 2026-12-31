---
title: "ControlBindingOverride"
description: "A persisted custom binding override targeting a named action and binding slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](/source/src/Smoke.Runtime/ControlPreferences.cs)

A persisted custom binding override targeting a named action and binding slot.

```csharp
public readonly struct ControlBindingOverride : IEquatable<ControlBindingOverride>
```

## Constructors

### ControlBindingOverride(string, int, string)

```csharp
public ControlBindingOverride(string Action, int Slot, string Binding)
```

A persisted custom binding override targeting a named action and binding slot.

## Fields

```csharp
public const int MaxSlotCount = 8
```

## Properties

```csharp
public string Action { get; init; }
public int Slot { get; init; }
public string Binding { get; init; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(ControlBindingOverride left, ControlBindingOverride right)
public static bool operator ==(ControlBindingOverride left, ControlBindingOverride right)
```
