---
title: "SimulationReplay"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](/source/src/Smoke.Testing/SimulationReplay.cs)

```csharp
public sealed class SimulationReplay
```

## Fields

```csharp
public const int ByteLimit = 67108864
```

## Properties

```csharp
public ReplaySetup Setup { get; }
public bool Complete { get; }
public int EventCount { get; }
```

## Methods

```csharp
public static Task<SimulationReplay> LoadAsync(string path, CancellationToken cancellationToken = default)
```

## Related types

[`ReplaySetup`](/reference/smoke-testing/replaysetup/)
