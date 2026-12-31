---
title: "SimulationReplay"
description: "Public class in Smoke.Testing."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReplay.cs)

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
