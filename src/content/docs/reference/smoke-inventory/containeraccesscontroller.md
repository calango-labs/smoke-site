---
title: "ContainerAccessController"
description: "Allocation-free state machine governing timed container reach transitions (fast body holsters vs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ContainerAccessController.cs)

Allocation-free state machine governing timed container reach transitions (fast body holsters vs. vulnerable backpack access).

```csharp
public struct ContainerAccessController
```

## Properties

```csharp
public readonly bool IsActive { get; }
public readonly ContainerAccessState CurrentState { get; }
```

## Methods

```csharp
public bool TryBegin(in ContainerAccessProfile profile, int actionTag, bool isSprinting)
public ContainerAccessState Step(float deltaSeconds, bool isSprinting, bool interrupted, out bool completed, out int completedActionTag)
public void Cancel()
```

## Related types

[`ContainerAccessProfile`](/reference/smoke-inventory/containeraccessprofile/), [`ContainerAccessState`](/reference/smoke-inventory/containeraccessstate/)
