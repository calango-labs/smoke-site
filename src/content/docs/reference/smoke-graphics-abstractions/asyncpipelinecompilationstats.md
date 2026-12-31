---
title: "AsyncPipelineCompilationStats"
description: "Runtime diagnostics for cache-probed asynchronous graphics pipeline compilation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/AsyncPipelineCompilation.cs)

Runtime diagnostics for cache-probed asynchronous graphics pipeline compilation.

```csharp
public readonly struct AsyncPipelineCompilationStats : IEquatable<AsyncPipelineCompilationStats>
```

## Constructors

### AsyncPipelineCompilationStats(bool, int, int, int, int, int, long)

```csharp
public AsyncPipelineCompilationStats(bool Supported, int CacheHits, int AsyncDispatched, int AsyncCompleted, int FailedCount, int PendingCount, long PreliminaryFallbackDraws)
```

Runtime diagnostics for cache-probed asynchronous graphics pipeline compilation.

## Properties

```csharp
public bool Supported { get; init; }
public int CacheHits { get; init; }
public int AsyncDispatched { get; init; }
public int AsyncCompleted { get; init; }
public int FailedCount { get; init; }
public int PendingCount { get; init; }
public long PreliminaryFallbackDraws { get; init; }
```

## Operators

```csharp
public static bool operator !=(AsyncPipelineCompilationStats left, AsyncPipelineCompilationStats right)
public static bool operator ==(AsyncPipelineCompilationStats left, AsyncPipelineCompilationStats right)
```
