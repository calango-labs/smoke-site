---
title: "StaticModelAsset"
description: "A static model projection and its material texture bindings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/StaticModelAsset.cs)

A static model projection and its material texture bindings.

```csharp
public sealed record StaticModelAsset : IEquatable<StaticModelAsset>
```

## Constructors

### StaticModelAsset(MeshData, RgbaTextureImage\[\], MeshTexture\[\])

```csharp
public StaticModelAsset(MeshData Mesh, RgbaTextureImage[] Images, MeshTexture[] Textures)
```

A static model projection and its material texture bindings.

## Fields

### CookedLayoutTag

```csharp
public const string CookedLayoutTag = "c5"
```

Cooked file-name tag; bumped whenever a cook adds data so older cooked copies are not reused.

Signatures without a description:

```csharp
public const string CookedExtension = ".smasset"
public const int LegacyCookedVersion = 1
public const int CookedVersion = 2
```

## Properties

### Lod1Mesh

```csharp
public MeshData? Lod1Mesh { get; init; }
```

Optional mid-distance LOD1 mesh when authored with explicit `_LOD1` suffixes.

### Lod2Mesh

```csharp
public MeshData? Lod2Mesh { get; init; }
```

Optional far-distance LOD2 mesh when authored with explicit `_LOD2` suffixes.

### Colliders

```csharp
public ReadOnlyMemory<StaticModelCollider> Colliders { get; init; }
```

Authored `COL_*` boxes in model space (walls, floors, stairs, doorway jambs). Empty for models cooked before colliders were stored or authored without any.

### Sockets

```csharp
public ReadOnlyMemory<StaticModelSocket> Sockets { get; init; }
```

Authored `Socket_*` attachment and emitter transforms in model space (e.g. optical centers, belt emitter).

Signatures without a description:

```csharp
public MeshData Mesh { get; init; }
public RgbaTextureImage[] Images { get; init; }
public MeshTexture[] Textures { get; init; }
```

## Methods

### TryFindSocket(string, out StaticModelSocket)

```csharp
public bool TryFindSocket(string name, out StaticModelSocket socket)
```

Finds an authored socket by exact name (case-sensitive).

### LoadCooked(string)

```csharp
public static StaticModelAsset LoadCooked(string path)
```

Loads a cooked `.smasset` model without referencing GLB or PNG importers.

### LoadCooked(string, IDictionary&lt;string, RgbaTextureImage>)

```csharp
public static StaticModelAsset LoadCooked(string path, IDictionary<string, RgbaTextureImage> sharedTextures)
```

Loads a cooked model of a world, reusing the textures that earlier calls with the same dictionary read. The keys are content hashes. Drop a texture by removing it, and do not share the dictionary between threads.

### ExtractSockets(ImportedScene)

```csharp
public static StaticModelSocket[] ExtractSockets(ImportedScene scene)
```

Extracts authored `Socket_*` nodes in model space without decoding textures.

### ExtractColliders(ImportedScene)

```csharp
public static StaticModelCollider[] ExtractColliders(ImportedScene scene)
```

Projects the authored collider meshes without decoding the asset's textures.

### SelectGpuTextureFormat(int, ReadOnlySpan&lt;MeshMaterial>, ReadOnlySpan&lt;MeshTexture>, RgbaTextureImage)

```csharp
public static TexturePixelFormat SelectGpuTextureFormat(int imageIndex, ReadOnlySpan<MeshMaterial> materials, ReadOnlySpan<MeshTexture> textures, RgbaTextureImage image)
```

Selects a GPU block-compressed format appropriate for the material slots referencing `imageIndex`.

### CompressTexturesForGpu(bool)

```csharp
public StaticModelAsset CompressTexturesForGpu(bool generateMipmaps = true)
```

Returns a copy of this model with RGBA8 textures cooked into BC1/BC4/BC5 mip-chains for GPU upload.

### CompressLayeredArray(in RgbaTextureImage, bool)

```csharp
public static RgbaTextureImage CompressLayeredArray(in RgbaTextureImage source, bool generateMipmaps = true)
```

Cooks an RGBA8 array into BC3 with a mip chain per layer, keeping the mip-major layer layout the renderer uploads. The terrain's albedo array carries colour with the layer height in alpha, and its normal array is packed for BC3 (roughness in R, normal Y in G, normal X in A, the DXT5nm layout), so alpha keeps eight levels where it matters.

### WriteCookedAsync(string, CancellationToken, bool)

```csharp
public Task WriteCookedAsync(string path, CancellationToken cancellationToken, bool compressTextures = false)
```

Writes a cooked `.smasset`. Images that are already cooked, such as those of a loaded model, are stored as they are.

### WriteCookedPrecompressed(string)

```csharp
public void WriteCookedPrecompressed(string path)
```

Synchronously writes a cooked `.smasset` using the model's already-compressed GPU images without re-cooking them. Intended for local disk caching after [`StaticModelAsset.CompressTexturesForGpu`](/reference/smoke-assets/staticmodelasset/).

Signatures without a description:

```csharp
public static StaticModelAsset Load(string path)
```

## Operators

```csharp
public static bool operator !=(StaticModelAsset? left, StaticModelAsset? right)
public static bool operator ==(StaticModelAsset? left, StaticModelAsset? right)
```

## Related types

[`ImportedScene`](/reference/smoke-assets/importedscene/), [`StaticModelCollider`](/reference/smoke-assets/staticmodelcollider/), [`StaticModelSocket`](/reference/smoke-assets/staticmodelsocket/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`TexturePixelFormat`](/reference/smoke-graphics-abstractions/texturepixelformat/)
