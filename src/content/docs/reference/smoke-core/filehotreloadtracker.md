---
title: "FileHotReloadTracker"
description: "Debounced file-change watcher whose FileHotReloadTracker.TryConsumeChanged polling path allocates zero heap bytes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/FileHotReloadTracker.cs)

Debounced file-change watcher whose [`FileHotReloadTracker.TryConsumeChanged`](/reference/smoke-core/filehotreloadtracker/) polling path allocates zero heap bytes.

```csharp
public sealed class FileHotReloadTracker : IDisposable
```

## Constructors

### FileHotReloadTracker(string, string, int)

```csharp
public FileHotReloadTracker(string pathOrDirectory, string filter = "*", int debounceMilliseconds = 150)
```

Watches `pathOrDirectory` for changes matching `filter`.

## Methods

### NotifyChange()

```csharp
public void NotifyChange()
```

Records a change signal so the next settled poll returns `true`.

### TryConsumeChanged()

```csharp
public bool TryConsumeChanged()
```

Returns `true` once after the debounce window has elapsed since the most recent change. Allocates zero heap memory.

Signatures without a description:

```csharp
public void Dispose()
```
