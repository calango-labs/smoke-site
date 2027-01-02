---
title: "AssetReloading"
description: "Connects cooked models and characters to an AssetReloader."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](/source/src/Smoke/AssetReloading.cs)

Connects cooked models and characters to an [`AssetReloader`](/reference/smoke-hosting/assetreloader/).

```csharp
public static class AssetReloading
```

## Methods

### WatchModel(AssetReloader, string, StaticModelAsset, MeshVisual, GameScene, Action&lt;StaticModelAsset, MeshVisual>?)

```csharp
public static void WatchModel(this AssetReloader reloader, string path, StaticModelAsset model, MeshVisual visual, GameScene scene, Action<StaticModelAsset, MeshVisual>? replaced = null)
```

Shows a cooked `.smasset` model in `scene` again whenever its file changes, with its textures and levels of detail.

- `reloader`: The reloader of the game.
- `path`: The cooked file.
- `model`: The model in use, loaded from the file.
- `visual`: The visual that the entities were added with.
- `scene`: The scene that draws them.
- `replaced`: Receives the new model and visual, for games that keep them to add entities later.

The new visual comes from [`StaticModelVisuals.ToVisual`](/reference/smoke/staticmodelvisuals/). For other levels of detail, use [`AssetReloader.Watch`](/reference/smoke-hosting/assetreloader/) with [`GameScene.ReplaceVisual`](/reference/smoke-hosting/gamescene/). Colliders and sockets are not applied to the running game. The report has a warning when they changed.

### WatchAnimationSet(AssetReloader, ReadOnlySpan&lt;string>, CharacterAnimationSet, Func&lt;CharacterAnimationSet>, IReadOnlyList&lt;AnimatedCharacter>, Action&lt;CharacterAnimationSet>?)

```csharp
public static void WatchAnimationSet(this AssetReloader reloader, ReadOnlySpan<string> paths, CharacterAnimationSet set, Func<CharacterAnimationSet> load, IReadOnlyList<AnimatedCharacter> characters, Action<CharacterAnimationSet>? replaced = null)
```

Builds an animation set again whenever one of its files changes, and gives it to the characters that use the old one.

- `reloader`: The reloader of the game.
- `paths`: The cooked model and the animation packs that `load` reads.
- `set`: The set in use.
- `load`: Loads the files and builds the set on a worker thread.
- `characters`: Every character of the game. Those with another set are left alone. The list is read at each reload.
- `replaced`: Receives the new set, for games that keep it or its clips.

[`AnimatedCharacter.ReplaceAnimationSet`](/reference/smoke-characters/animatedcharacter/) describes what a character keeps. Attached entities follow changed sockets, but ragdolls and bindings kept by the game do not. The report has a warning when sockets or joints moved.

## Related types

[`StaticModelAsset`](/reference/smoke-assets/staticmodelasset/), [`AnimatedCharacter`](/reference/smoke-characters/animatedcharacter/), [`CharacterAnimationSet`](/reference/smoke-characters/characteranimationset/), [`AssetReloader`](/reference/smoke-hosting/assetreloader/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`MeshVisual`](/reference/smoke-hosting/meshvisual/)
