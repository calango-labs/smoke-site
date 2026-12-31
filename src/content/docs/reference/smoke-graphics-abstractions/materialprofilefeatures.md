---
title: "MaterialProfileFeatures"
description: "Bitmask of optional extended PBR shading features enabled on a MeshMaterial."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialProfiles.cs)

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
