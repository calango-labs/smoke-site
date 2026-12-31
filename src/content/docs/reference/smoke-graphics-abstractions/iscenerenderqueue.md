---
title: "ISceneRenderQueue"
description: "Camera and 3D static/skinned mesh batch submission contract."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Camera and 3D static/skinned mesh batch submission contract.

```csharp
public interface ISceneRenderQueue
```

## Fields

```csharp
public const int MaxDeformationLatticeSlots = 64
```

## Methods

### SetDistantShadowMesh(MeshBatchHandle, MeshData?)

```csharp
bool SetDistantShadowMesh(MeshBatchHandle batch, MeshData? mesh)
```

Assigns or clears alternate static geometry used only by the outermost directional shadow cascade.

### SetMeshBatchMorphWeights(MeshBatchHandle, ReadOnlySpan&lt;float>)

```csharp
void SetMeshBatchMorphWeights(MeshBatchHandle batch, ReadOnlySpan<float> weights)
```

Updates bind-space morph target weights for a mesh batch created from a mesh with morph targets.

### SetGrassCardCullRange(MeshBatchHandle, MeshDistanceRange)

```csharp
void SetGrassCardCullRange(MeshBatchHandle batch, MeshDistanceRange range)
```

Sets the optional draw range for a grass card batch's color-only instances.

### ReplaceMeshBatchInstances(MeshBatchHandle, ReadOnlySpan&lt;ViewportMeshInstance>)

```csharp
bool ReplaceMeshBatchInstances(MeshBatchHandle batch, ReadOnlySpan<ViewportMeshInstance> poses)
```

Replaces every pose of a batch, keeping its mesh, textures and GPU buffers (any length, empty included). Returns false when the renderer cannot do it in place; the caller then removes and adds the batch again.

### SetSkinnedMeshMorphWeights(SkinnedBatchHandle, ReadOnlySpan&lt;float>)

```csharp
void SetSkinnedMeshMorphWeights(SkinnedBatchHandle batch, ReadOnlySpan<float> weights)
```

Updates bind-space morph target weights for a skinned mesh batch created from a mesh with morph targets.

Signatures without a description:

```csharp
void SetDeformationLattice(int slot, in MeshDeformationLattice lattice)
void ClearDeformationLattice(int slot)
void SetBatchPreview(string name, Vector3 boundsMin, Vector3 boundsMax)
void SetMesh(MeshData mesh, ReadOnlyMemory<RgbaTextureImage> images = default, ReadOnlyMemory<MeshTexture> textures = default)
void SetOccluders(ReadOnlySpan<OccluderBox> occluders)
void SetReflectionProbes(ReadOnlySpan<ReflectionProbe> probes)
void SetLightProbeVolume(LightProbeVolume? volume)
void SetMeshInstances(ReadOnlySpan<ViewportMeshInstance> instances, Vector3 boundsMin, Vector3 boundsMax)
void SetMeshInstance(int index, ViewportMeshInstance instance)
void SetFollowCamera(Vector3 target, float yaw, float pitch, float distance)
void SetCamera(in Camera3D camera)
void ClearCustomCamera()
MeshBatchHandle AddMeshBatch(MeshData mesh, ReadOnlySpan<ViewportMeshInstance> poses, ReadOnlyMemory<RgbaTextureImage> images = default, ReadOnlyMemory<MeshTexture> textures = default)
MeshBatchHandle AddMeshBatchSharedMaterials(MeshBatchHandle sourceBatch, MeshData mesh, ReadOnlySpan<ViewportMeshInstance> poses)
void SetMeshBatchInstance(MeshBatchHandle batch, int index, ViewportMeshInstance instance)
bool RemoveMeshBatch(MeshBatchHandle batch)
SkinnedBatchHandle AddSkinnedMeshBatch(SkinnedMeshData mesh, ReadOnlySpan<ViewportMeshInstance> poses, Vector3 boundsMin, Vector3 boundsMax, ReadOnlyMemory<RgbaTextureImage> images = default, ReadOnlyMemory<MeshTexture> textures = default)
SkinnedBatchHandle AddSkinnedMeshBatchSharedMaterials(SkinnedBatchHandle sourceBatch, SkinnedMeshData mesh, ReadOnlySpan<ViewportMeshInstance> poses, Vector3 boundsMin, Vector3 boundsMax)
void SetSkinnedMeshPalettes(SkinnedBatchHandle batch, ReadOnlySpan<Matrix4x4> palettes)
void SetSkinnedMeshInstance(SkinnedBatchHandle batch, int index, ViewportMeshInstance instance)
bool RemoveSkinnedMeshBatch(SkinnedBatchHandle batch)
void SetDebugDrawList(DebugDrawList? debugDrawList)
```

## Related types

[`DebugDrawList`](/reference/smoke-graphics-abstractions/debugdrawlist/), [`LightProbeVolume`](/reference/smoke-graphics-abstractions/lightprobevolume/), [`MeshBatchHandle`](/reference/smoke-graphics-abstractions/meshbatchhandle/), [`MeshData`](/reference/smoke-graphics-abstractions/meshdata/), [`MeshDeformationLattice`](/reference/smoke-graphics-abstractions/meshdeformationlattice/), [`MeshDistanceRange`](/reference/smoke-graphics-abstractions/meshdistancerange/), [`MeshTexture`](/reference/smoke-graphics-abstractions/meshtexture/), [`OccluderBox`](/reference/smoke-graphics-abstractions/occluderbox/), [`ReflectionProbe`](/reference/smoke-graphics-abstractions/reflectionprobe/), [`RgbaTextureImage`](/reference/smoke-graphics-abstractions/rgbatextureimage/), [`SkinnedBatchHandle`](/reference/smoke-graphics-abstractions/skinnedbatchhandle/), [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/), [`ViewportMeshInstance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/), [`Camera3D`](/reference/smoke-mathematics/camera3d/)
