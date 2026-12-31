---
title: "RenderGraphImageHandle"
description: "Typed handle identifying an image resource tracked by a RenderGraphStateTracker."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/RenderGraph.cs)

Typed handle identifying an image resource tracked by a [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/).

```csharp
public readonly struct RenderGraphImageHandle : IEquatable<RenderGraphImageHandle>
```

## Constructors

### RenderGraphImageHandle(int)

```csharp
public RenderGraphImageHandle(int Index)
```

Typed handle identifying an image resource tracked by a [`RenderGraphStateTracker`](/reference/smoke-graphics-abstractions/rendergraphstatetracker/).

## Properties

```csharp
public int Index { get; init; }
public static RenderGraphImageHandle Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(RenderGraphImageHandle left, RenderGraphImageHandle right)
public static bool operator ==(RenderGraphImageHandle left, RenderGraphImageHandle right)
```
