---
title: "SkinnedBatchHandle"
description: "Typed handle identifying a GPU-skinned mesh batch owned by an IViewportRenderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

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
