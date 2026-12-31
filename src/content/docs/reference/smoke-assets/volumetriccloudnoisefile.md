---
title: "VolumetricCloudNoiseFile"
description: "Reads and writes the .smcloud pack: the seven volumetric cloud noise textures behind one Zstandard stream."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/VolumetricCloudNoiseFile.cs)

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
