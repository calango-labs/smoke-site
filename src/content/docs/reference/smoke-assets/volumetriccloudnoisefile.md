---
title: "VolumetricCloudNoiseFile"
description: "Reads and writes the .smcloud pack: the seven volumetric cloud noise textures behind one Zstandard stream."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/VolumetricCloudNoiseFile.cs)

Reads and writes the `.smcloud` pack: the seven volumetric cloud noise textures behind one Zstandard stream.

```csharp
public static class VolumetricCloudNoiseFile
```

## Methods

```csharp
public static VolumetricCloudNoise Read(string path)
public static VolumetricCloudNoise Decode(ReadOnlySpan<byte> file)
public static byte[] Encode(VolumetricCloudNoise noise)
```

## Related types

[`VolumetricCloudNoise`](/reference/smoke-graphics-abstractions/volumetriccloudnoise/)
