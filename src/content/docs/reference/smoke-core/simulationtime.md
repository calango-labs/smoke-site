---
title: "SimulationTime"
description: "Explicit integer simulation time value measured in microseconds, suitable for monotonic timelines, exact event deadlines, and drift-free long-horizon advances."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/SimulationTime.cs)

Explicit integer simulation time value measured in microseconds, suitable for monotonic timelines, exact event deadlines, and drift-free long-horizon advances.

```csharp
public readonly struct SimulationTime : IEquatable<SimulationTime>, IComparable<SimulationTime>
```

## Constructors

```csharp
public SimulationTime(long microseconds)
```

## Fields

```csharp
public const long MicrosecondsPerMillisecond = 1000
public const long MicrosecondsPerSecond = 1000000
public const long MicrosecondsPerMinute = 60000000
public const long MicrosecondsPerHour = 3600000000
```

## Properties

### Microseconds

```csharp
public long Microseconds { get; }
```

Signed microsecond count.

Signatures without a description:

```csharp
public static SimulationTime Zero { get; }
public static SimulationTime MinValue { get; }
public static SimulationTime MaxValue { get; }
public double TotalMilliseconds { get; }
public double TotalSeconds { get; }
```

## Methods

```csharp
public static SimulationTime FromMicroseconds(long microseconds)
public static SimulationTime FromMilliseconds(long milliseconds)
public static SimulationTime FromSeconds(long seconds)
public static SimulationTime FromSeconds(double seconds)
public static SimulationTime FromMinutes(long minutes)
public static SimulationTime FromHours(long hours)
public static SimulationTime FromTimeSpan(TimeSpan duration)
public TimeSpan ToTimeSpan()
public int CompareTo(SimulationTime other)
```

## Operators

```csharp
public static SimulationTime operator +(SimulationTime left, SimulationTime right)
public static SimulationTime operator -(SimulationTime left, SimulationTime right)
public static SimulationTime operator -(SimulationTime value)
public static bool operator ==(SimulationTime left, SimulationTime right)
public static bool operator !=(SimulationTime left, SimulationTime right)
public static bool operator <(SimulationTime left, SimulationTime right)
public static bool operator <=(SimulationTime left, SimulationTime right)
public static bool operator >(SimulationTime left, SimulationTime right)
public static bool operator >=(SimulationTime left, SimulationTime right)
```
