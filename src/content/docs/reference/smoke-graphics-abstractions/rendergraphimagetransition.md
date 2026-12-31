---
title: "RenderGraphImageTransition"
description: "Planned state transition emitted by RenderGraphStateTracker for barrier batching."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Planned state transition emitted by [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/) for barrier batching.

```csharp
public readonly struct RenderGraphImageTransition : IEquatable<RenderGraphImageTransition>
```

## Constructors

### RenderGraphImageTransition(RenderGraphImageHandle, RenderGraphImageUsage, RenderGraphImageUsage)

```csharp
public RenderGraphImageTransition(RenderGraphImageHandle Handle, RenderGraphImageUsage Previous, RenderGraphImageUsage Next)
```

Planned state transition emitted by [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/) for barrier batching.

## Properties

```csharp
public RenderGraphImageHandle Handle { get; init; }
public RenderGraphImageUsage Previous { get; init; }
public RenderGraphImageUsage Next { get; init; }
```

## Operators

```csharp
public static bool operator !=(RenderGraphImageTransition left, RenderGraphImageTransition right)
public static bool operator ==(RenderGraphImageTransition left, RenderGraphImageTransition right)
```

## Related types

[`RenderGraphImageHandle`](/reference/smoke-graphics-abstractions/rendergraphimagehandle/), [`RenderGraphImageUsage`](/reference/smoke-graphics-abstractions/rendergraphimageusage/)
