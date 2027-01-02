---
title: "RagdollSegment"
description: "One body part of a RagdollShape, in metres, measured on a character that stands up and looks along +Z."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RagdollShape.cs)

One body part of a [`RagdollShape`](/reference/smoke-physics/ragdollshape/), in metres, measured on a character that stands up and looks along +Z.

```csharp
public readonly struct RagdollSegment : IEquatable<RagdollSegment>
```

## Constructors

### RagdollSegment(Vector3, Vector3, float, float)

```csharp
public RagdollSegment(Vector3 Joint, Vector3 End, float HalfWidth, float HalfDepth = 0)
```

One body part of a [`RagdollShape`](/reference/smoke-physics/ragdollshape/), in metres, measured on a character that stands up and looks along +Z.

- `Joint`: The joint that holds the part: the hips, lower spine, neck, shoulder, elbow, hip or knee. For the pelvis, its lower end.
- `End`: The far end: the top of the pelvis, chest and head, or the elbow, hand, knee and sole.
- `HalfWidth`: Half the width of the pelvis and chest, or the radius of the other parts.
- `HalfDepth`: Half the thickness from front to back. Only the pelvis and chest use it.

## Properties

### Joint

```csharp
public Vector3 Joint { get; init; }
```

The joint that holds the part: the hips, lower spine, neck, shoulder, elbow, hip or knee. For the pelvis, its lower end.

### End

```csharp
public Vector3 End { get; init; }
```

The far end: the top of the pelvis, chest and head, or the elbow, hand, knee and sole.

### HalfWidth

```csharp
public float HalfWidth { get; init; }
```

Half the width of the pelvis and chest, or the radius of the other parts.

### HalfDepth

```csharp
public float HalfDepth { get; init; }
```

Half the thickness from front to back. Only the pelvis and chest use it.

### FootLength

```csharp
public float FootLength { get; init; }
```

How far the foot of a shin reaches in front of it. Zero gives the foot no collider. Other parts ignore it.

## Operators

```csharp
public static bool operator !=(RagdollSegment left, RagdollSegment right)
public static bool operator ==(RagdollSegment left, RagdollSegment right)
```
