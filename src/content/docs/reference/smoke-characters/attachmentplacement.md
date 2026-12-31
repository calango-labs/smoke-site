---
title: "AttachmentPlacement"
description: "Places an authored attachment frame on a target frame in the caller's coordinate space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/AttachmentPlacement.cs)

Places an authored attachment frame on a target frame in the caller's coordinate space.

```csharp
public static class AttachmentPlacement
```

## Methods

```csharp
public static bool TryAlign(in Matrix4x4 attachment, in Matrix4x4 target, out Matrix4x4 placement)
public static (float Axial, float Lateral) MeasureOffset(Vector3 anchor, Vector3 point, Vector3 unitAxis)
```
