---
title: "SceneInspectionSnapshot"
description: "Immutable, detached, read-only snapshot of a GameScene and optional camera state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/InspectionContracts.cs)

Immutable, detached, read-only snapshot of a [`GameScene`](/reference/smoke-hosting/gamescene/) and optional camera state.

```csharp
public sealed class SceneInspectionSnapshot
```

## Fields

```csharp
public const int CurrentSchemaVersion = 1
public const string InspectionKind = "inspection"
```

## Properties

```csharp
public int SchemaVersion { get; }
public string Kind { get; }
public string Scenario { get; }
public string Checkpoint { get; }
public long? FrameIndex { get; }
public long? SimulationStep { get; }
public long? PresentedFrameIndex { get; }
public InspectionStatus Status { get; }
public IReadOnlyList<InspectionIssue> Issues { get; }
public InspectionCoordinateSpace CoordinateSpace { get; }
public bool SceneIsSealed { get; }
public InspectionCaptureMode CaptureMode { get; }
public InspectionCounts Counts { get; }
public CameraInspection? Camera { get; }
public IReadOnlyList<EntityInspection> Entities { get; }
public SubsystemInspectionBundle? Subsystems { get; }
```

## Methods

### CreateFromEntities(string, string, IReadOnlyList&lt;EntityInspection>, SubsystemInspectionBundle?)

```csharp
public static SceneInspectionSnapshot CreateFromEntities(string scenario, string checkpoint, IReadOnlyList<EntityInspection> entities, SubsystemInspectionBundle? subsystems = null)
```

Creates an immutable snapshot directly from pre-inspected entities (for example, offline world assets) without instantiating a runtime [`GameScene`](/reference/smoke-hosting/gamescene/).

### CreateFiltered(IReadOnlyList&lt;string>)

```csharp
public SceneInspectionSnapshot CreateFiltered(IReadOnlyList<string> entityIds)
```

Creates an independent filtered snapshot containing only the requested entity identifiers.

Signatures without a description:

```csharp
public bool TryGetEntity(string id, out EntityInspection? entity)
public EntityInspection GetRequiredEntity(string id)
```

## Related types

[`CameraInspection`](/reference/smoke-inspection/camerainspection/), [`EntityInspection`](/reference/smoke-inspection/entityinspection/), [`InspectionCaptureMode`](/reference/smoke-inspection/inspectioncapturemode/), [`InspectionCoordinateSpace`](/reference/smoke-inspection/inspectioncoordinatespace/), [`InspectionCounts`](/reference/smoke-inspection/inspectioncounts/), [`InspectionIssue`](/reference/smoke-inspection/inspectionissue/), [`InspectionStatus`](/reference/smoke-inspection/inspectionstatus/), [`SubsystemInspectionBundle`](/reference/smoke-inspection/subsysteminspectionbundle/)
