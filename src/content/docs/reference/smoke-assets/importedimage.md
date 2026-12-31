---
title: "ImportedImage"
description: "Encoded pixels from an embedded image in the source file."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

Encoded pixels from an embedded image in the source file.

```csharp
public readonly struct ImportedImage : IEquatable<ImportedImage>
```

## Constructors

### ImportedImage(string, ImportedImageFormat, ReadOnlyMemory&lt;byte>)

```csharp
public ImportedImage(string Name, ImportedImageFormat Format, ReadOnlyMemory<byte> Bytes)
```

Encoded pixels from an embedded image in the source file.

## Properties

```csharp
public string Name { get; init; }
public ImportedImageFormat Format { get; init; }
public ReadOnlyMemory<byte> Bytes { get; init; }
public TextureColorSpace ColorSpace { get; init; }
```

## Operators

```csharp
public static bool operator !=(ImportedImage left, ImportedImage right)
public static bool operator ==(ImportedImage left, ImportedImage right)
```

## Related types

[`ImportedImageFormat`](/reference/smoke-assets/importedimageformat/), [`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/)
