---
title: "DiagnosticOverlayFlags"
description: "Bitmask of runtime diagnostic visualizations associated with DiagnosticCameraController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/DiagnosticCameraController.cs)

Bitmask of runtime diagnostic visualizations associated with [`DiagnosticCameraController`](/reference/smoke-camera/diagnosticcameracontroller/).

```csharp
[Flags]
public enum DiagnosticOverlayFlags : byte
```

## Values

- `None = 0`
- `PhysicsColliders = 1`
- `NavMeshTiles = 2`
- `OdorPlumes = 4`
- `AcousticZones = 8`
- `FrustumBudgets = 16`
