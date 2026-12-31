---
title: "AnimationPack"
description: "A set of named clips authored on one source skeleton, ready to be retargeted onto a character: what the game reads from a motion pack."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AnimationPack.cs)

A set of named clips authored on one source skeleton, ready to be retargeted onto a character: what the game reads from a motion pack. It loads either from a GLB (development) or from the cooked `.smanim` file the build ships.

```csharp
public sealed class AnimationPack
```

Little-endian layout: a 16-byte header (`SMAP`, version, flags, raw length, payload length) and a payload, Zstandard-compressed when that is smaller, holding the target-ready flag, skeleton (name, parent, rest TRS, inverse bind and root parent matrices per joint) and the clips (name, then per track: joint, path, interpolation, key times and XYZW values). Loading-time only: it allocates.

## Constructors

```csharp
public AnimationPack(Skeleton skeleton, ReadOnlySpan<string> names, ReadOnlySpan<AnimationClip> clips)
```

## Fields

### CookedExtension

```csharp
public const string CookedExtension = ".smanim"
```

Extension of the cooked file the build ships in place of the GLB.

## Properties

### Skeleton

```csharp
public Skeleton Skeleton { get; }
```

The skeleton the clips were authored on.

Signatures without a description:

```csharp
public bool TargetReady { get; }
public ReadOnlySpan<string> Names { get; }
public ReadOnlySpan<AnimationClip> Clips { get; }
```

## Methods

### PrepareFor(Skeleton)

```csharp
public AnimationPack PrepareFor(Skeleton target)
```

Offline preparation. A cooked target pack is never retargeted again.

### ResolveClip(AnimationClip, Skeleton)

```csharp
public AnimationClip ResolveClip(AnimationClip clip, Skeleton target)
```

Direct playback for the distributed pack, import on demand for development sources.

### Find(string)

```csharp
public AnimationClip? Find(string name)
```

The clip named `name`, or null.

### FromScene(ImportedScene, int, HumanoidRigProfile?)

```csharp
public static AnimationPack FromScene(ImportedScene scene, int skinIndex = 0, HumanoidRigProfile? profile = null)
```

Every animation of a scene, on the skeleton of skin `skinIndex`.

### Load(string)

```csharp
public static AnimationPack Load(string path)
```

Loads a cooked `.smanim` file. For GLB files, use `Smoke.Assets.Authoring`.

Signatures without a description:

```csharp
public bool Contains(string name)
public static AnimationPack Load(string path, HumanoidRigProfile? profile)
public void Write(Stream output)
public void Save(string path)
public static AnimationPack Read(ReadOnlySpan<byte> file, HumanoidRigProfile? profile = null)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HumanoidRigProfile`](/reference/smoke-animation/humanoidrigprofile/), [`Skeleton`](/reference/smoke-animation/skeleton/), [`ImportedScene`](/reference/smoke-assets/importedscene/)
