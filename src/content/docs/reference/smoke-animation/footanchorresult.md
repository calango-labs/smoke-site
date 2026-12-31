---
title: "FootAnchorResult"
description: "Resolved leg IK targets and anchor states produced by FootAnchorController.Step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootAnchorController.cs)

Resolved leg IK targets and anchor states produced by [`FootAnchorController.Step`](/reference/smoke-animation/footanchorcontroller/).

```csharp
public readonly struct FootAnchorResult : IEquatable<FootAnchorResult>
```

## Constructors

### FootAnchorResult(FootIkGroundTarget, FootIkGroundTarget, FootAnchorReleaseReason, FootAnchorReleaseReason, bool, bool)

```csharp
public FootAnchorResult(FootIkGroundTarget LeftTarget, FootIkGroundTarget RightTarget, FootAnchorReleaseReason LeftRelease, FootAnchorReleaseReason RightRelease, bool LeftAnchored, bool RightAnchored)
```

Resolved leg IK targets and anchor states produced by [`FootAnchorController.Step`](/reference/smoke-animation/footanchorcontroller/).

## Properties

```csharp
public FootIkGroundTarget LeftTarget { get; init; }
public FootIkGroundTarget RightTarget { get; init; }
public FootAnchorReleaseReason LeftRelease { get; init; }
public FootAnchorReleaseReason RightRelease { get; init; }
public bool LeftAnchored { get; init; }
public bool RightAnchored { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootAnchorResult left, FootAnchorResult right)
public static bool operator ==(FootAnchorResult left, FootAnchorResult right)
```

## Related types

[`FootAnchorReleaseReason`](/reference/smoke-animation/footanchorreleasereason/), [`FootIkGroundTarget`](/reference/smoke-animation/footikgroundtarget/)
