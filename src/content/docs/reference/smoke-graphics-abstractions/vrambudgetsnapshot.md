---
title: "VramBudgetSnapshot"
description: "Point-in-time snapshot of GPU device-local VRAM budget and usage reported by the graphics backend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Point-in-time snapshot of GPU device-local VRAM budget and usage reported by the graphics backend.

```csharp
public readonly struct VramBudgetSnapshot : IEquatable<VramBudgetSnapshot>
```

## Constructors

### VramBudgetSnapshot(ulong, ulong, bool)

```csharp
public VramBudgetSnapshot(ulong BudgetBytes, ulong UsageBytes, bool IsAvailable)
```

Point-in-time snapshot of GPU device-local VRAM budget and usage reported by the graphics backend.

## Properties

```csharp
public ulong BudgetBytes { get; init; }
public ulong UsageBytes { get; init; }
public bool IsAvailable { get; init; }
public static VramBudgetSnapshot Unavailable { get; }
public ulong AvailableBytes { get; }
public ulong OverBudgetBytes { get; }
public float UsageRatio { get; }
```

## Operators

```csharp
public static bool operator !=(VramBudgetSnapshot left, VramBudgetSnapshot right)
public static bool operator ==(VramBudgetSnapshot left, VramBudgetSnapshot right)
```
