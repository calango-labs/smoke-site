---
title: "SaveSession<TSnapshot>"
description: "Manages ordered off-thread world save commits via SaveCoordinator<TSnapshot> and asynchronous reloads after pending writes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/SaveSession.cs)

Manages ordered off-thread world save commits via [`SaveCoordinator<TSnapshot>`](/reference/smoke-persistence/savecoordinator-1/) and asynchronous reloads after pending writes.

```csharp
public sealed class SaveSession<TSnapshot> : IAsyncDisposable where TSnapshot : class
```

## Constructors

```csharp
public SaveSession(string savePath, Func<string, TSnapshot, CancellationToken, Task> write, Func<string, TSnapshot> load)
```

## Properties

```csharp
public string SavePath { get; }
```

## Methods

### TryLoadAsync(CancellationToken)

```csharp
public ValueTask<TSnapshot?> TryLoadAsync(CancellationToken cancellationToken = default)
```

Asynchronously drains any pending save write before loading the save file if present.

Signatures without a description:

```csharp
public Task EnqueueSaveAsync(TSnapshot snapshot, long sequence, CancellationToken cancellationToken = default)
public ValueTask DisposeAsync()
```
