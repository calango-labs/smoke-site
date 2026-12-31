---
title: "MaterialAlphaMode"
description: "glTF alpha modes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MeshData.cs)

glTF alpha modes. [`MaterialAlphaMode.Blend`](/reference/smoke-graphics-abstractions/materialalphamode/) draws after opaque geometry without writing depth or casting shadows.

```csharp
public enum MaterialAlphaMode : byte
```

## Values

- `Opaque = 0`
- `Mask = 1`
- `Blend = 2`
