---
title: "InventoryTransaction.Operation<TState, TInputs>"
description: "Public delegate in Smoke.Inventory."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Inventory/InventoryTransaction.cs)

```csharp
public delegate bool InventoryTransaction.Operation<TState, TInputs>(ref TState staged, in TInputs inputs) where TState : struct where TInputs : allows ref struct
```

## Constructors

```csharp
public Operation(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(ref TState staged, in TInputs inputs)
public virtual IAsyncResult BeginInvoke(ref TState staged, in TInputs inputs, AsyncCallback callback, object @object)
public virtual bool EndInvoke(ref TState staged, in TInputs inputs, IAsyncResult result)
```
