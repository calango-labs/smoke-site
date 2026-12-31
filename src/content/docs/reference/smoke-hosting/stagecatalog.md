---
title: "StageCatalog"
description: "Validated, order-independent progression graph of stages, entry points, and directed transitions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageProgression.cs)

Validated, order-independent progression graph of stages, entry points, and directed transitions. Supports linear paths, branching, hub returns (intentional cycles), and terminal destinations.

```csharp
public sealed class StageCatalog
```

## Constructors

```csharp
public StageCatalog(ReadOnlySpan<StageDefinition> stages, ReadOnlySpan<StageTransitionDefinition> transitions)
```

## Properties

```csharp
public int StageCount { get; }
public int TransitionCount { get; }
```

## Methods

```csharp
public bool TryGetStage(string stageId, out StageDefinition? stage)
public bool TryGetEntry(string stageId, string entryId, out EntryPointDefinition entry)
public bool CanTransition(string fromStageId, string toStageId, string targetEntryId, Func<string, bool>? hasFlag = null)
```

## Related types

[`EntryPointDefinition`](/reference/smoke-hosting/entrypointdefinition/), [`StageDefinition`](/reference/smoke-hosting/stagedefinition/), [`StageTransitionDefinition`](/reference/smoke-hosting/stagetransitiondefinition/)
