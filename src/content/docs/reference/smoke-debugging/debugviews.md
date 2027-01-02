---
title: "DebugViews"
description: "Draws the state of physics, navigation and perception as lines over the game, one switch per layer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Debugging`](/reference/smoke-debugging/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Debugging/DebugViews.cs)

Draws the state of physics, navigation and perception as lines over the game, one switch per layer.

```csharp
public sealed class DebugViews : IColliderGeometryVisitor, IContactVisitor, INavMeshPolygonVisitor
```

Create it only in games that want it. In each drawn frame call [`DebugViews.Begin`](/reference/smoke-debugging/debugviews/), then the Add methods, then [`DebugViews.Submit`](/reference/smoke-debugging/debugviews/). The Add methods do nothing while their layer is off, and no buffer exists until the first layer is switched on. It reads the game without changing it: contacts come from the solver, not from the events that the game drains.

## Constructors

### DebugViews(int, int)

```csharp
public DebugViews(int maxLines = 32768, int maxOverlayLines = 4096)
```

Draws the state of physics, navigation and perception as lines over the game, one switch per layer.

- `maxLines`: Lines hidden by what is in front of them that fit in one frame.
- `maxOverlayLines`: Lines seen through walls that fit in one frame.

Create it only in games that want it. In each drawn frame call [`DebugViews.Begin`](/reference/smoke-debugging/debugviews/), then the Add methods, then [`DebugViews.Submit`](/reference/smoke-debugging/debugviews/). The Add methods do nothing while their layer is off, and no buffer exists until the first layer is switched on. It reads the game without changing it: contacts come from the solver, not from the events that the game drains.

## Properties

### Layers

```csharp
public DebugLayers Layers { get; set; }
```

The layers to draw. None by default.

### MaxDistance

```csharp
public float MaxDistance { get; set; }
```

Distance from the eye within which everything but meshes is drawn.

### MeshDistance

```csharp
public float MeshDistance { get; set; }
```

Distance from the eye within which the triangles of collision meshes, such as terrain, are drawn.

### StimulusSeconds

```csharp
public float StimulusSeconds { get; set; }
```

How long a stimulus stays visible.

### DroppedLines

```csharp
public int DroppedLines { get; }
```

Lines of the last frame that did not fit. Above zero the picture is incomplete: reduce the distances or the layers, or raise the capacity.

## Methods

### Begin(Vector3, float)

```csharp
public bool Begin(Vector3 eye, float deltaSeconds)
```

Starts a frame.

- `eye`: The position of the camera.
- `deltaSeconds`: Time since the last frame, which ages the stimuli.
- Returns: False when every layer is off, so that the caller can skip the rest.

### AddColliders(PhysicsWorld)

```csharp
public void AddColliders(PhysicsWorld world)
```

Adds the collision shapes around the eye.

### AddContacts(PhysicsWorld)

```csharp
public void AddContacts(PhysicsWorld world)
```

Adds the contacts around the eye. The game still receives its own contact events.

### AddNavigationMesh(NavMeshWorld)

```csharp
public void AddNavigationMesh(NavMeshWorld world)
```

Adds the walkable polygons around the eye.

### AddPath(ReadOnlySpan&lt;Vector3>)

```csharp
public void AddPath(ReadOnlySpan<Vector3> points)
```

Adds a planned path, such as the points written by [`NavMeshQuery.PlanPath`](/reference/smoke-navigation/navmeshquery/).

### AddSightCone(Vector3, Vector2, in SightCone)

```csharp
public void AddSightCone(Vector3 eye, Vector2 facing, in SightCone cone)
```

Adds the field of view of one observer.

- `eye`: Where the observer looks from.
- `facing`: Direction in X and Z. Zero sees all around, as in [`SightCone.Contains`](/reference/smoke-perception/sightcone/).
- `cone`: The cone the observer tests with.

### AddHearingRange(Vector3, in HearingRange)

```csharp
public void AddHearingRange(Vector3 ear, in HearingRange range)
```

Adds the range of one listener.

### AddStimulus(in SensoryStimulusEvent)

```csharp
public void AddStimulus(in SensoryStimulusEvent stimulus)
```

Remembers a stimulus for [`DebugViews.StimulusSeconds`](/reference/smoke-debugging/debugviews/). Call it once when the game emits one, also between frames.

### AddStimulus(Vector3, float, SensoryChannel)

```csharp
public void AddStimulus(Vector3 origin, float radius, SensoryChannel channel = SensoryChannel.Hearing)
```

Remembers a stimulus that is not a [`SensoryStimulusEvent`](/reference/smoke-perception/sensorystimulusevent/), such as a [`PropagatedStimulus`](/reference/smoke-perception/propagatedstimulus/).

### Submit(IViewportRenderer)

```csharp
public void Submit(IViewportRenderer renderer)
```

Gives the lines to the renderer, or takes them away when every layer is off.

## Related types

[`DebugLayers`](/reference/smoke-debugging/debuglayers/), [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`INavMeshPolygonVisitor`](/reference/smoke-navigation/inavmeshpolygonvisitor/), [`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/), [`HearingRange`](/reference/smoke-perception/hearingrange/), [`SensoryChannel`](/reference/smoke-perception/sensorychannel/), [`SensoryStimulusEvent`](/reference/smoke-perception/sensorystimulusevent/), [`SightCone`](/reference/smoke-perception/sightcone/), [`IColliderGeometryVisitor`](/reference/smoke-physics/icollidergeometryvisitor/), [`IContactVisitor`](/reference/smoke-physics/icontactvisitor/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
