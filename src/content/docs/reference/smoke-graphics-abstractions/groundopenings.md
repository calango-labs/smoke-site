---
title: "GroundOpenings"
description: "Where a grass field opens onto bare soil."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GroundOpenings.cs)

Where a grass field opens onto bare soil. It mirrors `groundBareness` in `ground-cover.glsl`, which the terrain and the blades share, so gameplay agrees with what is drawn: change both together.

```csharp
public static class GroundOpenings
```

## Methods

### Bareness(float, float, float)

```csharp
public static float Bareness(float x, float z, float share)
```

0 where grass covers the ground, 1 on bare soil, at world X, Z in metres.

- `share`: Rough part of the field, 0-1, that is open ([`GrassFieldStyle.BareGround`](/reference/smoke-graphics-abstractions/grassfieldstyle/)).
