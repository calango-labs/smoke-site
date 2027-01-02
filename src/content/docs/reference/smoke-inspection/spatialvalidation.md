---
title: "SpatialValidation"
description: "Opt-in checks on one immutable checkpoint."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SpatialValidation.Extended.cs)

Opt-in checks on one immutable checkpoint. Distances are in metres.

```csharp
public sealed class SpatialValidation
```

## Constructors

```csharp
public SpatialValidation(SceneInspectionSnapshot snapshot, bool warningsAsErrors = false)
```

## Properties

```csharp
public int CandidatesEvaluated { get; }
public int PairsEvaluated { get; }
public IReadOnlyList<InspectionIssue> Issues { get; }
public InspectionStatus Status { get; }
public bool Passed { get; }
```

## Methods

### Overlap(string, string, float, string?)

```csharp
public void Overlap(string first, string second, float tolerance = 0, string? excludeReason = null)
```

Tests the intersection lengths of visual bounds, not a physical penetration depth.

### Spawn(string, BoundingBox3, string, BoundingBox3, float)

```csharp
public void Spawn(string id, BoundingBox3 volume, string obstacleId, BoundingBox3 collider, float tolerance = 0)
```

Use actual axis-aligned collision boxes selected by the scenario, excluding triggers.

### Ground(string, Vector3, float?, float, float, bool)

```csharp
public void Ground(string id, Vector3 support, float? height, float gapLimit, float burialLimit, bool required = true)
```

Check each specified support point independently against a sampled height.

### SpawnCapsule(string, PhysicsWorld?, Vector3, float, float, CollisionLayer, bool, CharacterController?, PhysicsBodyId?, float, bool)

```csharp
public void SpawnCapsule(string id, PhysicsWorld? world, Vector3 feetPosition, float radius, float height, CollisionLayer layerMask = CollisionLayer.All, bool ignoreTriggers = true, CharacterController? ignoredCharacter = null, PhysicsBodyId? ignoredBody = null, float supportClearance = 0.005, bool required = true)
```

Validates that an upright capsule at `feetPosition` fits in `world` without penetrating obstacles. Allows floor contact within `supportClearance`. Does not teleport the character.

### SpawnSphere(string, PhysicsWorld?, Vector3, float, CollisionLayer, bool, CharacterController?, PhysicsBodyId?, bool)

```csharp
public void SpawnSphere(string id, PhysicsWorld? world, Vector3 center, float radius, CollisionLayer layerMask = CollisionLayer.All, bool ignoreTriggers = true, CharacterController? ignoredCharacter = null, PhysicsBodyId? ignoredBody = null, bool required = true)
```

Validates that a sphere at `center` does not penetrate colliders in `world`.

### GroundSupport(string, PhysicsWorld?, IReadOnlyList&lt;Vector3>, float, float, GroundSupportPolicy, float, float, CollisionLayer, CharacterController?, bool)

```csharp
public void GroundSupport(string id, PhysicsWorld? world, IReadOnlyList<Vector3> supportPoints, float gapLimit, float burialLimit, GroundSupportPolicy policy = GroundSupportPolicy.All, float probeOriginLift = 0.5, float maxProbeDistance = 5, CollisionLayer layerMask = (CollisionLayer)4294967275, CharacterController? ignoredCharacter = null, bool required = true)
```

Evaluates multiple support points against real downward raycasts in `world`. Never substitutes Y=0 for missing samples.

### GroundSupport(string, IReadOnlyList&lt;Vector3>, Func&lt;Vector3, float?>, float, float, GroundSupportPolicy, bool)

```csharp
public void GroundSupport(string id, IReadOnlyList<Vector3> supportPoints, Func<Vector3, float?> heightSampler, float gapLimit, float burialLimit, GroundSupportPolicy policy = GroundSupportPolicy.All, bool required = true)
```

Evaluates multiple support points against a caller-supplied height sampler with an explicit aggregation policy.

### InteractionReach(string, Vector3, Vector3, float, PhysicsWorld?, CollisionLayer, CharacterController?, NavMeshQuery?, float, NavMeshFilterConfig?, int)

```csharp
public void InteractionReach(string id, Vector3 actorPosition, Vector3 interactionPoint, float maxReach, PhysicsWorld? world = null, CollisionLayer sightlineMask = (CollisionLayer)4294967279, CharacterController? ignoredCharacter = null, NavMeshQuery? navQuery = null, float navTolerance = 1, NavMeshFilterConfig? navFilter = null, int navMaxWaypoints = 256)
```

Validates interaction feasibility at an explicit `interactionPoint` (which may lie outside the target entity's center), separating distance reach, physical line-of-sight obstruction, and optional NavMesh route reachability.

### SceneDuplicates(float, float, IReadOnlySet&lt;(string, string)>?, float)

```csharp
public void SceneDuplicates(float positionTolerance = 0.01, float scaleTolerance = 0.01, IReadOnlySet<(string, string)>? intentionalPairs = null, float cellSize = 2)
```

Detects duplicate entity candidates sharing primary mesh identity and transform within tolerances, using spatial cell hashing to avoid O(N^2) all-pairs checks on large batches.

### SceneScaleBounds(float, float, IReadOnlySet&lt;string>?)

```csharp
public void SceneScaleBounds(float minScale, float maxScale, IReadOnlySet<string>? excludedEntityIds = null)
```

Validates that every inspected entity part scale lies within \[`minScale`, `maxScale`\].

### SceneZFighting(IReadOnlyList&lt;PlanarSurfaceDescriptor>, float, float, float, IReadOnlySet&lt;(string, string)>?, float)

```csharp
public void SceneZFighting(IReadOnlyList<PlanarSurfaceDescriptor> surfaces, float planeOffsetTolerance = 0.002, float minNormalAlignmentCosine = 0.9995, float minOverlapExtent = 0.001, IReadOnlySet<(string, string)>? excludedPairs = null, float cellSize = 4)
```

Detects coplanar overlapping planar surfaces that risk z-fighting. AABB overlap alone never triggers this rule. Emits warnings (suspects) unless `warningsAsErrors` is enabled. Uses spatial cell bucketing.

Signatures without a description:

```csharp
public void Clearance(string id, Vector2 opening, Vector2 agent, Vector2 totalMargin)
public void Route(string id, NavMeshQuery? query, Vector3 start, Vector3 goal, float tolerance, bool required = true, NavMeshFilterConfig? filter = null)
public void Route(string id, NavMeshQuery? query, Vector3 start, Vector3 goal, float tolerance, int maxWaypoints, bool required = true, NavMeshFilterConfig? filter = null)
public string WriteToRunDirectory(string runDirectory)
public void CameraObstruction(string id, PhysicsWorld? world, Vector3 cameraEye, IReadOnlyList<Vector3> targetSamplePoints, CollisionLayer layerMask = (CollisionLayer)4294967279, CharacterController? ignoredCharacter = null, bool required = true)
public void UISafeArea(UISubsystemInspection? ui, UIRect safeArea, float tolerance = 0.5, bool required = true)
public void UIOverlap(UISubsystemInspection? ui, float tolerance = 0.5, IReadOnlySet<(string, string)>? excludedPairs = null, bool required = true)
public void UITextTruncation(UISubsystemInspection? ui, float tolerance = 0.5, bool required = true)
```

## Related types

[`GroundSupportPolicy`](/reference/smoke-inspection/groundsupportpolicy/), [`InspectionIssue`](/reference/smoke-inspection/inspectionissue/), [`InspectionStatus`](/reference/smoke-inspection/inspectionstatus/), [`PlanarSurfaceDescriptor`](/reference/smoke-inspection/planarsurfacedescriptor/), [`SceneInspectionSnapshot`](/reference/smoke-inspection/sceneinspectionsnapshot/), [`UISubsystemInspection`](/reference/smoke-inspection/uisubsysteminspection/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/), [`NavMeshFilterConfig`](/reference/smoke-navigation/navmeshfilterconfig/), [`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/), [`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`UIRect`](/reference/smoke-ui/uirect/)
