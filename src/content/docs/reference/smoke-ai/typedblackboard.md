---
title: "TypedBlackboard"
description: "Fixed-capacity, zero-allocation, Native AOT-safe typed blackboard keyed by integer IDs (e.g."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/TypedBlackboard.cs)

Fixed-capacity, zero-allocation, Native AOT-safe typed blackboard keyed by integer IDs (e.g. enum values cast to `Int32`).

```csharp
public sealed class TypedBlackboard
```

## Constructors

### TypedBlackboard(int)

```csharp
public TypedBlackboard(int capacity = 32)
```

Creates a blackboard with pre-allocated storage for `capacity` entries.

## Properties

### Count

```csharp
public int Count { get; }
```

Number of entries currently stored.

### Capacity

```csharp
public int Capacity { get; }
```

Maximum number of entries this blackboard can hold without allocating.

## Methods

### Clear()

```csharp
public void Clear()
```

Removes all entries without allocating.

### Contains(int)

```csharp
public bool Contains(int key)
```

Returns `true` if any value is stored for `key`.

### Remove(int)

```csharp
public bool Remove(int key)
```

Removes the entry for `key` if present.

Signatures without a description:

```csharp
public bool TrySetFloat(int key, float value)
public void SetFloat(int key, float value)
public bool TryGetFloat(int key, out float value)
public bool TrySetInt(int key, int value)
public void SetInt(int key, int value)
public bool TryGetInt(int key, out int value)
public bool TrySetBool(int key, bool value)
public void SetBool(int key, bool value)
public bool TryGetBool(int key, out bool value)
public bool TrySetVector3(int key, Vector3 value)
public void SetVector3(int key, Vector3 value)
public bool TryGetVector3(int key, out Vector3 value)
```
