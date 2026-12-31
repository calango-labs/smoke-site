---
title: "StageDefinition"
description: "Immutable definition of one stage and its stable entry points."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageProgression.cs)

Immutable definition of one stage and its stable entry points.

```csharp
public sealed class StageDefinition
```

## Constructors

```csharp
public StageDefinition(string stageId, ReadOnlySpan<EntryPointDefinition> entryPoints, bool isTerminal = false)
```

## Properties

```csharp
public string StageId { get; }
public bool IsTerminal { get; }
public ReadOnlySpan<EntryPointDefinition> EntryPoints { get; }
```

## Methods

```csharp
public bool TryGetEntry(string entryId, out EntryPointDefinition entry)
```

## Related types

[`EntryPointDefinition`](/reference/smoke-hosting/entrypointdefinition/)
