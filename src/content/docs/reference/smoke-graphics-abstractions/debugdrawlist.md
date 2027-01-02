---
title: "DebugDrawList"
description: "Fixed-capacity, zero-allocation 3D wireframe debug draw buffer supporting both depth-tested world lines and always-on-top X-ray overlay lines."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/DebugDrawList.cs)

Fixed-capacity, zero-allocation 3D wireframe debug draw buffer supporting both depth-tested world lines and always-on-top X-ray overlay lines.

```csharp
public sealed class DebugDrawList
```

## Constructors

### DebugDrawList(int, int)

```csharp
public DebugDrawList(int maxDepthTestedLines = 4096, int maxOverlayLines = 1024)
```

Creates a debug draw list with pre-allocated depth-tested and overlay line capacities.

## Properties

### MaxDepthTestedLines

```csharp
public int MaxDepthTestedLines { get; }
```

Maximum number of depth-tested lines that fit without dropping.

### MaxOverlayLines

```csharp
public int MaxOverlayLines { get; }
```

Maximum number of overlay (X-ray) lines that fit without dropping.

### DepthTestedLineCount

```csharp
public int DepthTestedLineCount { get; }
```

Number of depth-tested line segments recorded since the last [`DebugDrawList.Clear`](/reference/smoke-graphics-abstractions/debugdrawlist/).

### OverlayLineCount

```csharp
public int OverlayLineCount { get; }
```

Number of overlay line segments recorded since the last [`DebugDrawList.Clear`](/reference/smoke-graphics-abstractions/debugdrawlist/).

### DroppedLineCount

```csharp
public int DroppedLineCount { get; }
```

Number of line segments that did not fit since the last [`DebugDrawList.Clear`](/reference/smoke-graphics-abstractions/debugdrawlist/).

### DepthTestedVertices

```csharp
public ReadOnlySpan<DebugLineVertex> DepthTestedVertices { get; }
```

Active depth-tested line-list vertices (2 per segment).

### OverlayVertices

```csharp
public ReadOnlySpan<DebugLineVertex> OverlayVertices { get; }
```

Active overlay line-list vertices (2 per segment).

## Methods

### Clear()

```csharp
public void Clear()
```

Clears all recorded segments in O(1) without allocating.

### AddLine(Vector3, Vector3, UIColorRgba, bool)

```csharp
public bool AddLine(Vector3 start, Vector3 end, UIColorRgba color, bool depthTested = true)
```

Appends a single 3D line segment, returning `false` when the target buffer is full.

### AddBox(BoundingBox3, UIColorRgba, bool)

```csharp
public void AddBox(BoundingBox3 bounds, UIColorRgba color, bool depthTested = true)
```

Appends the 12 wireframe edges of an axis-aligned bounding box.

### AddOrientedBox(Vector3, Vector3, Quaternion, UIColorRgba, bool)

```csharp
public void AddOrientedBox(Vector3 center, Vector3 halfExtents, Quaternion rotation, UIColorRgba color, bool depthTested = true)
```

Appends the 12 wireframe edges of an oriented bounding box.

### AddWireSphere(Vector3, float, UIColorRgba, int, bool)

```csharp
public void AddWireSphere(Vector3 center, float radius, UIColorRgba color, int segments = 16, bool depthTested = true)
```

Appends 3 orthogonal great circles approximating a wireframe sphere.

### AddCapsule(Vector3, Vector3, float, UIColorRgba, int, bool)

```csharp
public void AddCapsule(Vector3 bottom, Vector3 top, float radius, UIColorRgba color, int segments = 12, bool depthTested = true)
```

Appends a wireframe capsule between `bottom` and `top` hemisphere centers.

### AddCone(Vector3, Vector3, float, float, UIColorRgba, int, bool)

```csharp
public void AddCone(Vector3 apex, Vector3 direction, float length, float halfAngleRadians, UIColorRgba color, int segments = 12, bool depthTested = true)
```

Appends a wireframe cone from `apex` along `direction`.

### AddArrow(Vector3, Vector3, UIColorRgba, float, bool)

```csharp
public void AddArrow(Vector3 start, Vector3 end, UIColorRgba color, float headLength = 0.25, bool depthTested = true)
```

Appends a directional arrow with a 4-fin head.

### AddAxes(Vector3, Quaternion, float, bool)

```csharp
public void AddAxes(Vector3 origin, Quaternion rotation, float length = 1, bool depthTested = true)
```

Appends RGB coordinate axes at `origin` oriented by `rotation`.

## Related types

[`DebugLineVertex`](/reference/smoke-graphics-abstractions/debuglinevertex/), [`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
