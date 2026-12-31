---
title: "EquipmentInspectionController"
description: "Opt-in 3D equipment inspection camera and isolated preview scene controller."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/EquipmentInspectionController.cs)

Opt-in 3D equipment inspection camera and isolated preview scene controller. Uses semantic orbit/zoom/select inputs, fits framing to target bounds, allocates exclusive preview batches only while open, enforces renderer ownership on close, and never mutates the main gameplay camera or main scene batches.

```csharp
public sealed class EquipmentInspectionController
```

## Constructors

```csharp
public EquipmentInspectionController(float verticalFovRadians = 0.8975979)
```

## Fields

```csharp
public const float DefaultMinPitch = -1.35
public const float DefaultMaxPitch = 1.35
```

## Properties

```csharp
public bool IsOpen { get; }
public float Yaw { get; }
public float Pitch { get; }
public float Distance { get; }
public float MinDistance { get; }
public float MaxDistance { get; }
public Vector3 Target { get; }
public string? SelectedSlotId { get; }
public string? PreviewSlotId { get; }
public string? PreviewPartId { get; }
public int OpenCount { get; }
public int CloseCount { get; }
public bool HasExclusiveResources { get; }
```

## Methods

### FrameBounds(BoundingBox3, float)

```csharp
public void FrameBounds(BoundingBox3 bounds, float padding = 1.35)
```

Fits camera target and clamped zoom limits to the inspected object's 3D bounds.

### Orbit(float, float)

```csharp
public void Orbit(float deltaYawRadians, float deltaPitchRadians)
```

Applies semantic orbit deltas (radians), clamping pitch safely away from poles.

### Zoom(float)

```csharp
public void Zoom(float deltaDistance)
```

Applies a semantic zoom delta (positive zooms out, negative zooms in) within clamped bounds.

### GetInspectionCamera(float, float)

```csharp
public Camera3D GetInspectionCamera(float nearPlane = 0.05, float farPlane = 100)
```

Computes the isolated inspection [`Camera3D`](/reference/smoke-mathematics/camera3d/) without modifying the main game camera.

### Open(IViewportRenderer, BoundingBox3, Func&lt;GameScene, Dictionary&lt;string, Entity>>)

```csharp
public void Open(IViewportRenderer renderer, BoundingBox3 bounds, Func<GameScene, Dictionary<string, Entity>> buildInspectionScene)
```

Opens an isolated inspection session, allocating exclusive GPU batches only while open. If already open, closes the prior session on its owning renderer before opening on `renderer`. If committing the inspection scene fails, rolls back cleanly leaving zero leaked batches.

### BeginPartPreview(string, string)

```csharp
public bool BeginPartPreview(string slotId, string partId)
```

Shows a candidate preview entity for `slotId` before transaction commit. Rejects invalid or whitespace `slotId`/`partId` without mutating any active preview. Switching to a different slot restores the previous slot's exact pre-preview visibility first. Switching `partId` on the same slot preserves the original pre-preview visibility for cancellation.

### CancelPartPreview()

```csharp
public void CancelPartPreview()
```

Cancels the active part preview and restores the slot's exact pre-preview visibility.

### ConfirmPartPreview()

```csharp
public void ConfirmPartPreview()
```

Confirms the active part preview, leaving the installed part visible.

### Draw(IViewportRenderer)

```csharp
public void Draw(IViewportRenderer renderer)
```

Flushes dirty inspection scene updates to `renderer` while open.

### Close(IViewportRenderer?)

```csharp
public void Close(IViewportRenderer? renderer = null)
```

Closes the inspection session and releases all exclusive GPU batches on the owning renderer and managed references. When `renderer` is `null`, releases using the renderer the session was opened on. Throws `InvalidOperationException` without mutating state if a non-null `renderer` does not match the owning renderer. Safe to call repeatedly once closed.

Signatures without a description:

```csharp
public void SelectSlot(string? slotId)
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`Entity`](/reference/smoke-hosting/entity/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
