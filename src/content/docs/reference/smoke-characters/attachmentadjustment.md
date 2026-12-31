---
title: "AttachmentAdjustment"
description: "Rigid adjustment of an attachment in object space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/AttachmentAdjustment.cs)

Rigid adjustment of an attachment in object space. Translation is in millimetres.

```csharp
public readonly struct AttachmentAdjustment : IEquatable<AttachmentAdjustment>
```

## Constructors

### AttachmentAdjustment(Vector3, Vector3)

```csharp
public AttachmentAdjustment(Vector3 Millimeters, Vector3 Degrees)
```

Rigid adjustment of an attachment in object space. Translation is in millimetres.

## Properties

```csharp
public Vector3 Millimeters { get; init; }
public Vector3 Degrees { get; init; }
```

## Methods

```csharp
public Transform3 Apply(Transform3 anchor)
```

## Operators

```csharp
public static bool operator !=(AttachmentAdjustment left, AttachmentAdjustment right)
public static bool operator ==(AttachmentAdjustment left, AttachmentAdjustment right)
```

## Related types

[`Transform3`](/reference/smoke-mathematics/transform3/)
