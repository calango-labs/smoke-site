---
title: "SeedFailure"
description: "A run that failed with one seed."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationSeeds.cs)

A run that failed with one seed.

```csharp
public sealed record SeedFailure : IEquatable<SeedFailure>
```

## Constructors

### SeedFailure(int, Exception, string?)

```csharp
public SeedFailure(int Seed, Exception Error, string? ReplayPath)
```

A run that failed with one seed.

- `Seed`: The seed given to the game.
- `Error`: What the script threw.
- `ReplayPath`: The recording, or null when it could not be saved. The reason is then in `Error.Data["ReplayExportError"]`.

## Properties

### Seed

```csharp
public int Seed { get; init; }
```

The seed given to the game.

### Error

```csharp
public Exception Error { get; init; }
```

What the script threw.

### ReplayPath

```csharp
public string? ReplayPath { get; init; }
```

The recording, or null when it could not be saved. The reason is then in `Error.Data["ReplayExportError"]`.

## Operators

```csharp
public static bool operator !=(SeedFailure? left, SeedFailure? right)
public static bool operator ==(SeedFailure? left, SeedFailure? right)
```
