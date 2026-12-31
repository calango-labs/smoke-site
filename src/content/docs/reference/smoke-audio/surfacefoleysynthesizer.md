---
title: "SurfaceFoleySynthesizer"
description: "Allocation-free procedural SIMD synthesizer for surface-aware footsteps, tire skids, impacts, and ricochets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Audio`](/reference/smoke-audio/), assembly `Smoke.Audio`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Audio/SurfaceFoleySynthesizer.cs)

Allocation-free procedural SIMD synthesizer for surface-aware footsteps, tire skids, impacts, and ricochets.

```csharp
public static class SurfaceFoleySynthesizer
```

## Methods

### Synthesize(Span&lt;float>, int, SurfaceFoleyMaterial, SurfaceFoleyEvent, float, float, uint)

```csharp
public static void Synthesize(Span<float> monoOutput, int sampleRate, SurfaceFoleyMaterial material, SurfaceFoleyEvent kind, float intensity01 = 1, float wetness01 = 0, uint seed = 1)
```

Synthesizes mono PCM samples into `monoOutput` with zero heap allocations.

### CreateClip(int, float, SurfaceFoleyMaterial, SurfaceFoleyEvent, float, float, uint)

```csharp
public static AudioClip CreateClip(int sampleRate, float durationSeconds, SurfaceFoleyMaterial material, SurfaceFoleyEvent kind, float intensity01 = 1, float wetness01 = 0, uint seed = 1)
```

Allocates and synthesizes a reusable mono [`AudioClip`](/reference/smoke-audio/audioclip/) for bank initialization.

## Related types

[`AudioClip`](/reference/smoke-audio/audioclip/), [`SurfaceFoleyEvent`](/reference/smoke-audio/surfacefoleyevent/), [`SurfaceFoleyMaterial`](/reference/smoke-audio/surfacefoleymaterial/)
