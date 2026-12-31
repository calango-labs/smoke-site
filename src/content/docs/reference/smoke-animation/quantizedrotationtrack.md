---
title: "QuantizedRotationTrack"
description: "Smallest-three 47-bit quantized quaternion packing (ulong) and zero-allocation track sampling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/QuantizedRotationTrack.cs)

Smallest-three 47-bit quantized quaternion packing (`ulong`) and zero-allocation track sampling.

```csharp
public static class QuantizedRotationTrack
```

## Methods

### Pack(Quaternion)

```csharp
public static ulong Pack(Quaternion rotation)
```

Packs a quaternion into 47 bits (2-bit dropped index + three 15-bit smallest components).

### Unpack(ulong)

```csharp
public static Quaternion Unpack(ulong packed)
```

Reconstructs a unit quaternion from a packed 47-bit smallest-three value.

### Sample(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;ulong>, float)

```csharp
public static Quaternion Sample(ReadOnlySpan<float> times, ReadOnlySpan<ulong> packedKeys, float time)
```

Samples a sorted quantized rotation track at `time` using shortest-arc slerp.
