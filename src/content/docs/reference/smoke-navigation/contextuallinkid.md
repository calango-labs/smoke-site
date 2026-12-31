---
title: "ContextualLinkId"
description: "Stable identifier for a registered contextual traversal link."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Stable identifier for a registered contextual traversal link.

```csharp
public readonly struct ContextualLinkId : IEquatable<ContextualLinkId>
```

## Constructors

### ContextualLinkId(int)

```csharp
public ContextualLinkId(int Value)
```

Stable identifier for a registered contextual traversal link.

## Properties

```csharp
public int Value { get; init; }
public static ContextualLinkId Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(ContextualLinkId left, ContextualLinkId right)
public static bool operator ==(ContextualLinkId left, ContextualLinkId right)
```
