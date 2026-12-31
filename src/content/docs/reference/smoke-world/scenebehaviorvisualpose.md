---
title: "SceneBehaviorVisualPose"
description: "World-space pose of a behavior-owned dynamic visual."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SceneBehaviorContracts.cs)

World-space pose of a behavior-owned dynamic visual.

```csharp
public readonly struct SceneBehaviorVisualPose : IEquatable<SceneBehaviorVisualPose>
```

## Constructors

### SceneBehaviorVisualPose(Vector3, Quaternion, Vector3, Vector3, bool)

```csharp
public SceneBehaviorVisualPose(Vector3 Position, Quaternion Orientation, Vector3 Scale, Vector3 Tint, bool Visible)
```

World-space pose of a behavior-owned dynamic visual.

## Properties

```csharp
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
public Vector3 Scale { get; init; }
public Vector3 Tint { get; init; }
public bool Visible { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneBehaviorVisualPose left, SceneBehaviorVisualPose right)
public static bool operator ==(SceneBehaviorVisualPose left, SceneBehaviorVisualPose right)
```
