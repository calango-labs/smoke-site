---
title: "CameraTrauma"
description: "Perlin-noise quadratic camera trauma/shake generator with deterministic decay and zero allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CameraTrauma.cs)

Perlin-noise quadratic camera trauma/shake generator with deterministic decay and zero allocations.

```csharp
public struct CameraTrauma
```

## Constructors

### CameraTrauma()

```csharp
public CameraTrauma()
```

Creates a camera trauma generator with tuned default amplitudes and decay.

## Properties

### Trauma

```csharp
public readonly float Trauma { get; }
```

Current normalized trauma level in \[0, 1\].

Signatures without a description:

```csharp
public float DecayRate { readonly get; set; }
public float Frequency { readonly get; set; }
public float MaxTranslation { readonly get; set; }
public float MaxPitchRadians { readonly get; set; }
public float MaxYawRadians { readonly get; set; }
public float MaxRollRadians { readonly get; set; }
public int Seed { readonly get; set; }
```

## Methods

### AddTrauma(float)

```csharp
public void AddTrauma(float amount)
```

Adds non-negative trauma clamped to \[0, 1\].

### Reset()

```csharp
public void Reset()
```

Resets trauma and accumulated noise time to zero.

### Step(float)

```csharp
public void Step(float dt)
```

Advances the shake clock and decays trauma linearly by [`CameraTrauma.DecayRate`](/reference/smoke-camera/cameratrauma/).

### Evaluate()

```csharp
public readonly CameraShakeOffset Evaluate()
```

Evaluates the current quadratic (`Trauma²`) translational and rotational shake offset.

## Related types

[`CameraShakeOffset`](/reference/smoke-camera/camerashakeoffset/)
