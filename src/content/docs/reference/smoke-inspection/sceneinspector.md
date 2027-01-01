---
title: "SceneInspector"
description: "Captures structured, immutable, read-only snapshots of a GameScene on its owning thread."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SceneInspector.cs)

Captures structured, immutable, read-only snapshots of a [`GameScene`](/reference/smoke-hosting/gamescene/) on its owning thread.

```csharp
public static class SceneInspector
```

## Methods

### Capture(GameScene, SceneInspectionRequest?)

```csharp
public static SceneInspectionSnapshot Capture(GameScene scene, SceneInspectionRequest? request = null)
```

Captures a full or filtered snapshot without invoking [`GameScene.Seal`](/reference/smoke-hosting/gamescene/), [`GameScene.Initialize`](/reference/smoke-hosting/gamescene/), or [`GameScene.Draw`](/reference/smoke-hosting/gamescene/).

### CaptureEntity(GameScene, string, SceneInspectionRequest?)

```csharp
public static SceneInspectionSnapshot CaptureEntity(GameScene scene, string entityId, SceneInspectionRequest? request = null)
```

Captures a filtered snapshot targeting a single entity identifier.

## Related types

[`GameScene`](/reference/smoke-hosting/gamescene/), [`SceneInspectionRequest`](/reference/smoke-inspection/sceneinspectionrequest/), [`SceneInspectionSnapshot`](/reference/smoke-inspection/sceneinspectionsnapshot/)
