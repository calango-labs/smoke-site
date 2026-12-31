---
title: "Noise2D"
description: "Deterministic, zero-allocation 2D gradient noise, fractional Brownian motion (FBM), and spatial cell hashing with portable Vector SIMD batch and grid evaluation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/Noise2D.cs)

Deterministic, zero-allocation 2D gradient noise, fractional Brownian motion (FBM), and spatial cell hashing with portable `Vector` SIMD batch and grid evaluation.

```csharp
public static class Noise2D
```

## Methods

### HashCell(int, int, int)

```csharp
public static uint HashCell(int x, int y, int seed = 0)
```

Returns a deterministic 32-bit hash for integer 2D grid coordinates and a seed.

### HashCell01(int, int, int)

```csharp
public static float HashCell01(int x, int y, int seed = 0)
```

Returns a deterministic uniform value in \[0, 1) for integer 2D grid coordinates.

### HashCellVector2(int, int, int)

```csharp
public static Vector2 HashCellVector2(int x, int y, int seed = 0)
```

Returns a deterministic 2D offset in \[0, 1) × \[0, 1) for stratified/jittered cell scatter (foliage, rocks, debris).

### Sample(float, float, int)

```csharp
public static float Sample(float x, float y, int seed = 0)
```

Evaluates 2D unit-gradient Perlin noise normalized to \[-1, 1\].

### Sample01(float, float, int)

```csharp
public static float Sample01(float x, float y, int seed = 0)
```

Evaluates 2D gradient noise remapped to \[0, 1\].

### Fbm(float, float, int, int, float, float)

```csharp
public static float Fbm(float x, float y, int seed = 0, int octaves = 4, float lacunarity = 2, float gain = 0.5)
```

Evaluates normalized 2D fractional Brownian motion (FBM) in \[-1, 1\].

### Fbm01(float, float, int, int, float, float)

```csharp
public static float Fbm01(float x, float y, int seed = 0, int octaves = 4, float lacunarity = 2, float gain = 0.5)
```

Evaluates normalized 2D fractional Brownian motion (FBM) remapped to \[0, 1\].

### SampleBatch(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, Span&lt;float>, int)

```csharp
public static void SampleBatch(ReadOnlySpan<float> xs, ReadOnlySpan<float> ys, Span<float> destination, int seed = 0)
```

Evaluates 2D gradient noise for arbitrary coordinate pairs using portable SIMD (`Vector`) with a scalar tail. Output values lie in \[-1, 1\].

### FbmBatch(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, Span&lt;float>, int, int, float, float)

```csharp
public static void FbmBatch(ReadOnlySpan<float> xs, ReadOnlySpan<float> ys, Span<float> destination, int seed = 0, int octaves = 4, float lacunarity = 2, float gain = 0.5)
```

Evaluates normalized 2D FBM for arbitrary coordinate pairs using portable SIMD (`Vector`) with a scalar tail. Output values lie in \[-1, 1\].

### SampleGrid(float, float, float, float, int, int, Span&lt;float>, int)

```csharp
public static void SampleGrid(float originX, float originY, float stepX, float stepY, int width, int height, Span<float> destination, int seed = 0)
```

Evaluates 2D gradient noise over a regular row-major grid into `destination` without requiring caller coordinate buffers. Output values lie in \[-1, 1\].

### FbmGrid(float, float, float, float, int, int, Span&lt;float>, int, int, float, float)

```csharp
public static void FbmGrid(float originX, float originY, float stepX, float stepY, int width, int height, Span<float> destination, int seed = 0, int octaves = 4, float lacunarity = 2, float gain = 0.5)
```

Evaluates normalized 2D FBM over a regular row-major grid into `destination` without requiring caller coordinate buffers. Output values lie in \[-1, 1\].
