---
title: Load models and textures
description: Build meshes in code, show cooked models with textures, and convert GLB files with a tool.
---

A [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/) holds triangles and materials, and a [`MeshVisual`](/reference/smoke-hosting/meshvisual/) adds a scale and textures so that [`GameScene`](/reference/smoke-hosting/gamescene/) can draw it. A [`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/) reads the same data from a cooked `.smasset` file.

## Example

This game builds a textured pyramid, 1 metre wide and 1 metre tall, with no asset files.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;

await Game.RunAsync<PyramidGame>();

public sealed class PyramidGame : Game
{
    private Entity _pyramid;

    protected override void Load()
    {
        // A 2x2 checker: four RGBA8 pixels, top row first.
        byte[] pixels = [255, 200, 40, 255, 90, 60, 20, 255, 90, 60, 20, 255, 255, 200, 40, 255];
        RgbaTextureImage[] images = [new(2, 2, pixels, TextureColorSpace.Srgb)];
        MeshTexture[] textures = [new(0, new MeshSampler(TextureAddressMode.Repeat,
            TextureAddressMode.Repeat, TextureFilter.Nearest, TextureFilter.Nearest))];

        var visual = new MeshVisual(BuildPyramid(), images: images, textures: textures);
        _pyramid = Scene.Add(visual);
        Camera.Follow(_pyramid);
    }

    public static MeshData BuildPyramid()
    {
        Vector3[] c = [new(-.5f, 0, .5f), new(.5f, 0, .5f), new(.5f, 0, -.5f), new(-.5f, 0, -.5f)];
        var apex = new Vector3(0, 1, 0);
        var vertices = new List<MeshVertex>();
        var indices = new List<uint>();

        // Counter-clockwise as seen from outside the solid.
        for (var i = 0; i < 4; i++)
            AddTriangle(c[i], c[(i + 1) % 4], apex);
        AddTriangle(c[0], c[3], c[2]);
        AddTriangle(c[0], c[2], c[1]);
        var material = new MeshMaterial("Checker", 1, 1, 1, 1, Metallic: 0, Roughness: .8f)
        {
            BaseColorTextureIndex = 0
        };
        return new MeshData("Pyramid", [.. vertices], [.. indices],
            [new MeshPrimitive(0, (uint)indices.Count, MaterialIndex: 0)], [material]);
        void AddTriangle(Vector3 a, Vector3 b, Vector3 d)
        {
            var n = Vector3.Normalize(Vector3.Cross(b - a, d - a));
            Add(a, n, 0, 1);
            Add(b, n, 1, 1);
            Add(d, n, .5f, 0);
        }
        void Add(Vector3 p, Vector3 n, float u, float v)
        {
            indices.Add((uint)vertices.Count);
            vertices.Add(new MeshVertex(p.X, p.Y, p.Z, 1, 1, 1, n.X, n.Y, n.Z, u, v));
        }
    }
    protected override void Update(float deltaTime) =>
        _pyramid.Position += Movement * (3 * deltaTime);
}
```

## Geometry rules

- Units are metres. +Y is up and the built-in movement treats -Z as forward.
- A `MeshData` is an indexed triangle list. Front faces are counter-clockwise as seen from the front.
- Back faces are culled unless the material sets `DoubleSided` or an `AlphaMode` other than `Opaque`.
- A [`MeshVertex`](/reference/smoke-graphics-abstractions/meshvertex/) takes position, linear RGB color, normal, UV and tangent, in that order. The default normal is +Y, so pass real normals.
- UV (0, 0) is the top-left of the image, because images are stored top row first.
- [`MeshMaterial`](/reference/smoke-graphics-abstractions/meshmaterial/) color, alpha, metallic and roughness factors range from 0 to 1. The `color` tint of `Scene.Add` does too.
- The `MeshData` constructor copies your arrays. It throws `ArgumentException` or `ArgumentOutOfRangeException` for an empty mesh, a bad index, a non-finite value or a zero normal.
- `MeshData` is CPU data and has nothing to dispose.

## Textures

A material names a texture by index. `BaseColorTextureIndex` selects a [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), and its `ImageIndex` selects an [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/). Pass both arrays to the `MeshVisual`.

Use `TextureColorSpace.Srgb` for base color and emissive images. Use `TextureColorSpace.Linear` for normal, metallic-roughness and occlusion images. An RGBA8 image with one mip level needs exactly `width * height * 4` bytes. The Vulkan renderer rejects images over 4096 pixels on a side and texture indices that do not exist.

## Draw and move models

Entities that share one untextured `MeshData` are drawn as instances. Every textured `Scene.Add` call creates its own batch and uploads its own copy, so keep the number of textured entities small.

A scene entity lets you change its position and visibility. Its scale and tint are fixed when you add it, and it has no rotation. To rotate a rigid mesh, call `AddMeshBatch` in `ConfigureRenderer` and `SetMeshBatchInstance` in `Draw` on the [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/) with a `ViewportMeshInstance`.

## Load a cooked model

`Smoke.Assets` reads `.smasset` files without the GLB or PNG importers. Copy the file next to your executable, load it, and pass its mesh, images and textures together.

```csharp
using Smoke.Assets;
using Smoke.Hosting;
public static class CrateLoader
{
    public static MeshVisual Load()
    {
        var path = Path.Combine(AppContext.BaseDirectory, "assets", "crate.smasset");
        var model = StaticModelAsset.Load(path);
        return new MeshVisual(model.Mesh, images: model.Images, textures: model.Textures);
    }
}
```

Call `CrateLoader.Load()` in `Load`, keep the result, and reuse it for each `Scene.Add`. `Load` throws `NotSupportedException` for a `.glb` path or any other extension, and `InvalidDataException` for a damaged or unsupported cooked file.

## Convert GLB files in a tool

GLB import lives in the `Smoke.Assets.Authoring` project. Reference it from an asset tool, not from your game. This fragment is the body of such a tool.

```csharp fragment
using Smoke.Assets;
var model = StaticModelAuthoring.LoadGlb("source/crate.glb");
await model.WriteCookedAsync("assets/crate.smasset", CancellationToken.None, compressTextures: true);
```

The importer merges all nodes into one mesh and applies their transforms. It converts no axes or units, so author the file in metres with +Y up, as glTF specifies. `_LOD1` and `_LOD2` meshes become `Lod1Mesh` and `Lod2Mesh`, `COL_*` meshes become `Colliders`, and `Socket_*` nodes become `Sockets`.

During development a tool can also call `StaticModelAuthoring.LoadStaticModelCompressed(path)`, which caches the compressed result on disk.

## Common mistakes

- You load a `.glb` with `StaticModelAsset.Load`. Cook it to `.smasset` with a tool first.
- You pass only `model.Mesh` to `MeshVisual`. Pass `images` and `textures` too.
- Your faces are invisible. Reverse the order of two indices in each triangle, or set `DoubleSided` for a flat card.
- You expect `Colliders` to block movement. `GameScene` only draws, so create the shapes yourself as in [physics](/guides/physics/).

## Check it

`GameTestSession` from `Smoke.Testing` runs `Load` without a window, so a bad mesh or a bad `Scene.Add` call fails there. You can also assert winding against the normals. This test stands alone with a one-triangle game.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;
using Smoke.Testing;
using Xunit;
public sealed class TriangleGame : Game
{
    public MeshData Mesh { get; } = new("Triangle",
        [new(-1, 0, 0, 1, 1, 1, 0, 0, 1), new(1, 0, 0, 1, 1, 1, 0, 0, 1), new(0, 1, 0, 1, 1, 1, 0, 0, 1)],
        [0, 1, 2]);
    protected override void Load() => Scene.Add(new MeshVisual(Mesh));
    protected override void Update(float deltaTime)
    {
    }
}
public sealed class TriangleTests
{
    [Fact]
    public async Task WindingMatchesNormal()
    {
        await using var session = await GameTestSession<TriangleGame>.CreateAsync(() => new TriangleGame());
        var v = session.Game.Mesh.Vertices.Span;
        var i = session.Game.Mesh.Indices.Span;
        Vector3 At(MeshVertex p) => new(p.X, p.Y, p.Z);
        var face = Vector3.Cross(At(v[(int)i[1]]) - At(v[(int)i[0]]), At(v[(int)i[2]]) - At(v[(int)i[0]]));
        Assert.True(Vector3.Dot(face, new Vector3(v[0].NX, v[0].NY, v[0].NZ)) > 0);
    }
}
```

A headless session uploads nothing to a renderer, so it does not validate texture bindings or show how the model looks. See [testing](/guides/testing/).

## Limits

- `GameScene` draws rigid meshes only. For skinned meshes see [animation](/guides/animation/).
- `GameScene` draws `Mesh` and does not switch to `Lod1Mesh` or `Lod2Mesh`.
- The default image decoder reads non-interlaced 8-bit PNG only.
- The GLB importer reads triangle lists from one embedded buffer. It rejects external buffers and sparse accessors.
