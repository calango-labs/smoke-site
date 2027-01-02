---
title: "SubsystemInspectionBundle"
description: "Optional on-demand subsystem inspection payloads attached to a SceneInspectionSnapshot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

Optional on-demand subsystem inspection payloads attached to a [`SceneInspectionSnapshot`](/reference/smoke-inspection/sceneinspectionsnapshot/).

```csharp
public sealed class SubsystemInspectionBundle
```

## Constructors

```csharp
public SubsystemInspectionBundle()
```

## Properties

```csharp
public PhysicsSubsystemInspection? Physics { get; init; }
public IReadOnlyList<CameraSightlineInspection>? Sightlines { get; init; }
public NavigationSubsystemInspection? Navigation { get; init; }
public AnimationSubsystemInspection? Animation { get; init; }
public RenderingResourcesInspection? Rendering { get; init; }
public AudioSubsystemInspection? Audio { get; init; }
public UISubsystemInspection? UI { get; init; }
```

## Related types

[`AnimationSubsystemInspection`](/reference/smoke-inspection/animationsubsysteminspection/), [`AudioSubsystemInspection`](/reference/smoke-inspection/audiosubsysteminspection/), [`CameraSightlineInspection`](/reference/smoke-inspection/camerasightlineinspection/), [`NavigationSubsystemInspection`](/reference/smoke-inspection/navigationsubsysteminspection/), [`PhysicsSubsystemInspection`](/reference/smoke-inspection/physicssubsysteminspection/), [`RenderingResourcesInspection`](/reference/smoke-inspection/renderingresourcesinspection/), [`UISubsystemInspection`](/reference/smoke-inspection/uisubsysteminspection/)
