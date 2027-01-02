---
title: "AssetReloader"
description: "Development tool that loads files again when they change, while the game keeps running."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/AssetReloader.cs)

Development tool that loads files again when they change, while the game keeps running. Add it to the host and call Watch during Load.

```csharp
public sealed class AssetReloader : GameSubsystem, IDisposable, IAsyncDisposable
```

Files are read on a worker thread. The new value is applied on the thread that updates the game, which is also the renderer's, after the fixed steps of a frame and before it is drawn. It also works while the simulation is paused and without a window.

A file that cannot be read is tried again for a short time, because another program can still be writing it. If that does not help, or if applying it fails, the previous value stays in use and the error is reported. A file that changes while it is read is read again.

## Constructors

### AssetReloader(Action&lt;AssetReloadReport>?, TimeSpan?, TimeSpan?)

```csharp
public AssetReloader(Action<AssetReloadReport>? report = null, TimeSpan? settleTime = null, TimeSpan? retryTime = null)
```

Creates a reloader that watches nothing yet.

- `report`: Receives the outcome of every reload, on the thread that updates the game.
- `settleTime`: How long a file must stay unchanged before it is read. 150 milliseconds when omitted.
- `retryTime`: How long a file that cannot be read is tried again. 2 seconds when omitted.

## Properties

### ExecutionOrder

```csharp
public override int ExecutionOrder { get; }
```

Before the other subsystems, so that they see new values in the same frame and the files are released even if loading fails.

## Methods

### Watch&lt;T>(string, T, Func&lt;string, T>, Action&lt;AssetReload&lt;T>>)

```csharp
public void Watch<T>(string path, T current, Func<string, T> load, Action<AssetReload<T>> apply)
```

Loads one file again whenever it changes.

- `path`: The file. It does not have to exist yet.
- `current`: The value in use, which becomes the first [`AssetReload.Previous`](/reference/smoke-hosting/assetreload-1/).
- `load`: Reads the file on a worker thread. It must not touch the running game. For JSON, pass a generated JsonSerializerContext.
- `apply`: Puts the new value to use. It should throw before it changes anything if it cannot.

### Watch&lt;T>(ReadOnlySpan&lt;string>, T, Func&lt;T>, Action&lt;AssetReload&lt;T>>)

```csharp
public void Watch<T>(ReadOnlySpan<string> paths, T current, Func<T> load, Action<AssetReload<T>> apply)
```

Loads a value made from several files again whenever one of them changes, such as a character and its animation packs.

- `paths`: The files. They do not have to exist yet.
- `current`: The value in use, which becomes the first [`AssetReload.Previous`](/reference/smoke-hosting/assetreload-1/).
- `load`: Reads the files on a worker thread. It must not touch the running game.
- `apply`: Puts the new value to use. It should throw before it changes anything if it cannot.

### Poll()

```csharp
public void Poll()
```

Starts and applies the reloads that are due. The host calls it every frame. Call it yourself, between simulation steps and on the renderer thread, only when no host runs this subsystem. It allocates nothing while no file changes.

### OnUpdate(in FrameStepContext)

```csharp
protected override void OnUpdate(in FrameStepContext frame)
```

Override for per-frame work. Runs once per frame after all fixed steps, even while the simulation is paused.

### OnShutdown()

```csharp
protected override void OnShutdown()
```

Stops watching. A file that is still being read is ignored.

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `Dispose`, `DisposeAsync`, `IsEnabled`

## Related types

[`AssetReloadReport`](/reference/smoke-hosting/assetreloadreport/), [`FrameStepContext`](/reference/smoke-hosting/framestepcontext/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/)
