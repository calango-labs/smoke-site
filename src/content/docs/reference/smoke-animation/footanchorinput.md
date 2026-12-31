---
title: "FootAnchorInput"
description: "Per-step inputs to FootAnchorController.Step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootAnchorController.cs)

Per-step inputs to [`FootAnchorController.Step`](/reference/smoke-animation/footanchorcontroller/).

```csharp
public readonly struct FootAnchorInput : IEquatable<FootAnchorInput>
```

## Constructors

### FootAnchorInput(bool, bool, Vector3, Quaternion, float, float, float, FootContactRegion, FootContactRegion, FootSupportSample, FootSupportSample)

```csharp
public FootAnchorInput(bool IsGrounded, bool ResetRequested, Vector3 CharacterFeetWorld, Quaternion CharacterRotation, float DeltaSeconds, float LeftContactWeight, float RightContactWeight, FootContactRegion LeftRegion, FootContactRegion RightRegion, FootSupportSample LeftSupport, FootSupportSample RightSupport)
```

Per-step inputs to [`FootAnchorController.Step`](/reference/smoke-animation/footanchorcontroller/).

## Properties

```csharp
public bool IsGrounded { get; init; }
public bool ResetRequested { get; init; }
public Vector3 CharacterFeetWorld { get; init; }
public Quaternion CharacterRotation { get; init; }
public float DeltaSeconds { get; init; }
public float LeftContactWeight { get; init; }
public float RightContactWeight { get; init; }
public FootContactRegion LeftRegion { get; init; }
public FootContactRegion RightRegion { get; init; }
public FootSupportSample LeftSupport { get; init; }
public FootSupportSample RightSupport { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootAnchorInput left, FootAnchorInput right)
public static bool operator ==(FootAnchorInput left, FootAnchorInput right)
```

## Related types

[`FootContactRegion`](/reference/smoke-animation/footcontactregion/), [`FootSupportSample`](/reference/smoke-animation/footsupportsample/)
