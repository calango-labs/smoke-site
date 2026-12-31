---
title: "StageTransitionDefinition"
description: "Directed transition edge between stages in a StageCatalog."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageProgression.cs)

Directed transition edge between stages in a [`StageCatalog`](/reference/smoke-hosting/stagecatalog/).

```csharp
public readonly struct StageTransitionDefinition : IEquatable<StageTransitionDefinition>
```

## Constructors

```csharp
public StageTransitionDefinition(string fromStageId, string toStageId, string targetEntryId, string? requiredFlag = null)
```

## Properties

```csharp
public string FromStageId { get; }
public string ToStageId { get; }
public string TargetEntryId { get; }
public string? RequiredFlag { get; }
```

## Operators

```csharp
public static bool operator !=(StageTransitionDefinition left, StageTransitionDefinition right)
public static bool operator ==(StageTransitionDefinition left, StageTransitionDefinition right)
```
