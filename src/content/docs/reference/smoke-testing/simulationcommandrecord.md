---
title: "SimulationCommandRecord"
description: "Bounded command record captured inside a GameTestSession<TGame>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/SimulationReport.cs)

Bounded command record captured inside a [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/).

```csharp
public sealed record SimulationCommandRecord : IEquatable<SimulationCommandRecord>
```

## Constructors

### SimulationCommandRecord(long, SimulationCommandCategory, string, ulong, ulong, Vector3?, string?)

```csharp
public SimulationCommandRecord(long Sequence, SimulationCommandCategory Category, string Name, ulong FrameIndex, ulong SimulationStep, Vector3? Vector = null, string? Argument = null)
```

Bounded command record captured inside a [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/).

## Properties

```csharp
public long Sequence { get; init; }
public SimulationCommandCategory Category { get; init; }
public string Name { get; init; }
public ulong FrameIndex { get; init; }
public ulong SimulationStep { get; init; }
public Vector3? Vector { get; init; }
public string? Argument { get; init; }
```

## Operators

```csharp
public static bool operator !=(SimulationCommandRecord? left, SimulationCommandRecord? right)
public static bool operator ==(SimulationCommandRecord? left, SimulationCommandRecord? right)
```

## Related types

[`SimulationCommandCategory`](/reference/smoke-testing/simulationcommandcategory/)
