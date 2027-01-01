---
title: "SceneInspectionRequest"
description: "Parameters controlling a single on-demand SceneInspector.Capture call."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Parameters controlling a single on-demand [`SceneInspector.Capture`](/reference/smoke-inspection/sceneinspector/) call.

```csharp
public sealed class SceneInspectionRequest
```

## Constructors

```csharp
public SceneInspectionRequest()
```

## Properties

```csharp
public string Scenario { get; init; }
public string Checkpoint { get; init; }
public long? FrameIndex { get; init; }
public long? SimulationStep { get; init; }
public long? PresentedFrameIndex { get; init; }
public IReadOnlyList<EntityBinding> Bindings { get; init; }
public InspectionCameraInput? Camera { get; init; }
public IReadOnlyList<string>? EntityIds { get; init; }
public SubsystemInspectionBundle? Subsystems { get; init; }
```

## Related types

[`EntityBinding`](/reference/smoke-inspection/entitybinding/), [`InspectionCameraInput`](/reference/smoke-inspection/inspectioncamerainput/), [`SubsystemInspectionBundle`](/reference/smoke-inspection/subsysteminspectionbundle/)
