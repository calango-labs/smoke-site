---
title: "CloudField"
description: "Builds periodic weather and density fields on the loading thread."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/CloudField.cs)

Builds periodic weather and density fields on the loading thread. No renderer or asset pack is required.

```csharp
public static class CloudField
```

## Methods

### Generate(int, float, CancellationToken)

```csharp
public static VolumetricCloudNoise Generate(int seed, float peak = 0.35, CancellationToken cancellationToken = default)
```

Generates a repeatable field. The peak is the normalized altitude of maximum condensation.

## Related types

[`VolumetricCloudNoise`](/reference/smoke-graphics-abstractions/volumetriccloudnoise/)
