---
title: "MaterialProfileFeatures"
description: "Bitmask of optional extended PBR shading features enabled on a MeshMaterial."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MaterialProfiles.cs)

Bitmask of optional extended PBR shading features enabled on a [`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/).

```csharp
[Flags]
public enum MaterialProfileFeatures : byte
```

## Values

- `None = 0`
- `Clearcoat = 1`
- `Subsurface = 2`
- `Transmission = 4`
- `Anisotropy = 8`
