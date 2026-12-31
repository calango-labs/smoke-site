---
title: "PipelineCacheDiagnosticSummary"
description: "Pipeline cache startup statistics exposed without referencing a concrete graphics backend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

Pipeline cache startup statistics exposed without referencing a concrete graphics backend.

```csharp
public readonly struct PipelineCacheDiagnosticSummary : IEquatable<PipelineCacheDiagnosticSummary>
```

## Constructors

### PipelineCacheDiagnosticSummary(bool, int, string?, long)

```csharp
public PipelineCacheDiagnosticSummary(bool LoadedFromDisk, int LoadedBytes, string? CachePath, long PipelineCreationTicks)
```

Pipeline cache startup statistics exposed without referencing a concrete graphics backend.

## Properties

```csharp
public bool LoadedFromDisk { get; init; }
public int LoadedBytes { get; init; }
public string? CachePath { get; init; }
public long PipelineCreationTicks { get; init; }
```

## Operators

```csharp
public static bool operator !=(PipelineCacheDiagnosticSummary left, PipelineCacheDiagnosticSummary right)
public static bool operator ==(PipelineCacheDiagnosticSummary left, PipelineCacheDiagnosticSummary right)
```
