---
title: "AtomicFile"
description: "Writes and flushes a temporary sibling file before replacing the destination."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/AtomicFile.cs)

Writes and flushes a temporary sibling file before replacing the destination.

```csharp
public static class AtomicFile
```

## Methods

```csharp
public static Task ReplaceAsync(string path, Func<FileStream, CancellationToken, Task> writeAsync, string tempPrefix = ".smoke-", CancellationToken cancellationToken = default)
```
