---
title: "FileChangeWatcher"
description: "Reports which files changed, once their writes have settled."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](/source/src/Smoke.Core/FileChangeWatcher.cs)

Reports which files changed, once their writes have settled. Polling allocates nothing while no file changes.

```csharp
public sealed class FileChangeWatcher : IDisposable
```

A file counts as changed when it is written, created or replaced by a rename, also if its folder appears later. Deleted files are not reported. Register files and poll from one thread at a time. Only [`FileChangeWatcher.NotifyChange`](/reference/smoke-core/filechangewatcher/) can be called from any thread.

## Constructors

### FileChangeWatcher(TimeSpan?)

```csharp
public FileChangeWatcher(TimeSpan? settleTime = null)
```

Creates a watcher without files.

- `settleTime`: How long a file must stay unchanged before it is reported. 150 milliseconds when omitted.

## Methods

### WatchFile(string)

```csharp
public void WatchFile(string path)
```

Watches one file, which does not have to exist yet.

### WatchDirectory(string, string, bool)

```csharp
public void WatchDirectory(string path, string filter = "*", bool includeSubdirectories = false)
```

Watches the files of a folder, which does not have to exist yet.

- `path`: The folder.
- `filter`: A file name with `*` and `?` wildcards.
- `includeSubdirectories`: Whether files in folders below it count too.

### NotifyChange(string)

```csharp
public void NotifyChange(string path)
```

Reports `path` as changed after the settle time. Any thread can call it.

### TryGetChanged(out string?)

```csharp
public bool TryGetChanged(out string? path)
```

Gets the full path of one file that changed and settled. Call it again until it returns false.

### Dispose()

```csharp
public void Dispose()
```

Stops watching. Nothing is reported afterwards.
