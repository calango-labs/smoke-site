---
title: "ReplaySetup"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReplay.cs)

```csharp
public sealed record ReplaySetup : IEquatable<ReplaySetup>
```

## Constructors

```csharp
public ReplaySetup(string Scenario, int Seed, IReadOnlyDictionary<string, string> Parameters, string? ContentVersion = null, string? InitialState = null, string? UncontrolledDependency = null)
```

## Properties

```csharp
public string Scenario { get; init; }
public int Seed { get; init; }
public IReadOnlyDictionary<string, string> Parameters { get; init; }
public string? ContentVersion { get; init; }
public string? InitialState { get; init; }
public string? UncontrolledDependency { get; init; }
```

## Operators

```csharp
public static bool operator !=(ReplaySetup? left, ReplaySetup? right)
public static bool operator ==(ReplaySetup? left, ReplaySetup? right)
```
