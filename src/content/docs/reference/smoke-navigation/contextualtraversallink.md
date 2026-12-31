---
title: "ContextualTraversalLink"
description: "Directional off-mesh/contextual connection with consumer-supplied cost, availability, required capabilities, opaque action tag, and optional tile ownership."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/ContextualTraversal.cs)

Directional off-mesh/contextual connection with consumer-supplied cost, availability, required capabilities, opaque action tag, and optional tile ownership. Action execution stays outside `Smoke.Navigation`.

```csharp
public readonly struct ContextualTraversalLink : IEquatable<ContextualTraversalLink>
```

## Constructors

### ContextualTraversalLink(ContextualLinkId, Vector3, Vector3, bool, float, ulong, int, int, bool)

```csharp
public ContextualTraversalLink(ContextualLinkId Id, Vector3 Start, Vector3 End, bool Bidirectional, float TraversalCost, ulong RequiredCapabilities, int ActionTag, int TileKey = 0, bool IsAvailable = true)
```

Directional off-mesh/contextual connection with consumer-supplied cost, availability, required capabilities, opaque action tag, and optional tile ownership. Action execution stays outside `Smoke.Navigation`.

## Properties

```csharp
public ContextualLinkId Id { get; init; }
public Vector3 Start { get; init; }
public Vector3 End { get; init; }
public bool Bidirectional { get; init; }
public float TraversalCost { get; init; }
public ulong RequiredCapabilities { get; init; }
public int ActionTag { get; init; }
public int TileKey { get; init; }
public bool IsAvailable { get; init; }
```

## Operators

```csharp
public static bool operator !=(ContextualTraversalLink left, ContextualTraversalLink right)
public static bool operator ==(ContextualTraversalLink left, ContextualTraversalLink right)
```

## Related types

[`ContextualLinkId`](/reference/smoke-navigation/contextuallinkid/)
