---
title: "PoseActionEvent"
description: "Event emitted once per crossed marker during PoseInjectionHub.StepAndApply."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/PoseInjectionHub.cs)

Event emitted once per crossed marker during [`PoseInjectionHub.StepAndApply`](/reference/smoke-animation/poseinjectionhub/).

```csharp
public readonly struct PoseActionEvent : IEquatable<PoseActionEvent>
```

## Constructors

### PoseActionEvent(PoseInjectionSite, string, string, float)

```csharp
public PoseActionEvent(PoseInjectionSite Site, string ActionName, string EventName, float EventTimeSeconds)
```

Event emitted once per crossed marker during [`PoseInjectionHub.StepAndApply`](/reference/smoke-animation/poseinjectionhub/).

## Properties

```csharp
public PoseInjectionSite Site { get; init; }
public string ActionName { get; init; }
public string EventName { get; init; }
public float EventTimeSeconds { get; init; }
```

## Operators

```csharp
public static bool operator !=(PoseActionEvent left, PoseActionEvent right)
public static bool operator ==(PoseActionEvent left, PoseActionEvent right)
```

## Related types

[`PoseInjectionSite`](/reference/smoke-animation/poseinjectionsite/)
