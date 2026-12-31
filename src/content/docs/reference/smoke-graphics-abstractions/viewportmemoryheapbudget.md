---
title: "ViewportMemoryHeapBudget"
description: "Capacity and driver estimates for a graphics memory heap, in bytes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Capacity and driver estimates for a graphics memory heap, in bytes.

```csharp
public readonly struct ViewportMemoryHeapBudget : IEquatable<ViewportMemoryHeapBudget>
```

## Constructors

### ViewportMemoryHeapBudget(int, bool, ulong, ulong, ulong)

```csharp
public ViewportMemoryHeapBudget(int HeapIndex, bool DeviceLocal, ulong CapacityBytes, ulong BudgetBytes, ulong UsageBytes)
```

Capacity and driver estimates for a graphics memory heap, in bytes.

## Properties

```csharp
public int HeapIndex { get; init; }
public bool DeviceLocal { get; init; }
public ulong CapacityBytes { get; init; }
public ulong BudgetBytes { get; init; }
public ulong UsageBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(ViewportMemoryHeapBudget left, ViewportMemoryHeapBudget right)
public static bool operator ==(ViewportMemoryHeapBudget left, ViewportMemoryHeapBudget right)
```
