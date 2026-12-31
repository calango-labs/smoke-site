---
title: "AtomicFile"
description: "Crash-safe atomic file replacement via temporary sibling write, disk flush, and overwrite move."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AtomicFile.cs)

Crash-safe atomic file replacement via temporary sibling write, disk flush, and overwrite move.

```csharp
public static class AtomicFile
```

## Methods

```csharp
public static Task ReplaceAsync(string path, Func<FileStream, CancellationToken, Task> writeAsync, string tempPrefix = ".smoke-", CancellationToken cancellationToken = default)
```
