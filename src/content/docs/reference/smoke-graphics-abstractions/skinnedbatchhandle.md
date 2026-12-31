---
title: "SkinnedBatchHandle"
description: "Typed handle identifying a GPU-skinned mesh batch owned by an IViewportRenderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Typed handle identifying a GPU-skinned mesh batch owned by an [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/).

```csharp
public readonly struct SkinnedBatchHandle : IEquatable<SkinnedBatchHandle>
```

## Constructors

### SkinnedBatchHandle(int)

```csharp
public SkinnedBatchHandle(int Value)
```

Typed handle identifying a GPU-skinned mesh batch owned by an [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/).

## Properties

```csharp
public int Value { get; init; }
public static SkinnedBatchHandle Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(SkinnedBatchHandle left, SkinnedBatchHandle right)
public static bool operator ==(SkinnedBatchHandle left, SkinnedBatchHandle right)
```
