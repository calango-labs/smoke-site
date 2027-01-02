---
title: "CharacterRagdoll.Adjustment"
description: "Changes the measured body, in metres and in the order of RagdollBone, for example to ignore a wide skirt."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke`, [source](/source/src/Smoke/Characters/CharacterRagdoll.cs)

Changes the measured body, in metres and in the order of [`RagdollBone`](/reference/smoke-physics/ragdollbone/), for example to ignore a wide skirt.

```csharp
public delegate void CharacterRagdoll.Adjustment(Span<RagdollSegment> segments)
```

## Constructors

```csharp
public Adjustment(object @object, nint method)
```

## Methods

```csharp
public virtual void Invoke(Span<RagdollSegment> segments)
public virtual IAsyncResult BeginInvoke(Span<RagdollSegment> segments, AsyncCallback callback, object @object)
public virtual void EndInvoke(IAsyncResult result)
```

## Related types

[`RagdollSegment`](/reference/smoke-physics/ragdollsegment/)
