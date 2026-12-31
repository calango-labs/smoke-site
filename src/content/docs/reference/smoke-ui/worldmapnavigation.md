---
title: "WorldMapNavigation"
description: "Session navigation state shared by the full map and minimap."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/WorldMapNavigation.cs)

Session navigation state shared by the full map and minimap.

```csharp
public sealed class WorldMapNavigation
```

## Constructors

### WorldMapNavigation(Vector2)

```csharp
public WorldMapNavigation(Vector2 size)
```

Session navigation state shared by the full map and minimap.

## Properties

```csharp
public Vector2 Size { get; }
public Vector2 CursorPosition { get; }
public Vector2? Marker { get; }
public WorldMapPresentation Presentation { get; }
```

## Methods

```csharp
public void Open(Vector2 position)
public void Update(Vector2 pan, int zoomSteps, bool toggleMarker, float dt, Vector2 viewportSize)
public void HandlePointer(in MapPointerCommand command, Vector2 min, Vector2 max, float pixelsToVirtual)
public bool IsMarkerAtCursor(float pixelsPerMeter)
public MapView GetView(Vector2 min, Vector2 max)
```

## Related types

[`MapPointerCommand`](/reference/smoke-ui/mappointercommand/), [`MapView`](/reference/smoke-ui/mapview/), [`WorldMapPresentation`](/reference/smoke-ui/worldmappresentation/)
