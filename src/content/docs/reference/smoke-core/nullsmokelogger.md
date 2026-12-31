---
title: "NullSmokeLogger"
description: "Public class in Smoke.Core."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Core`](/reference/smoke-core/), assembly `Smoke.Core`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Core/ISmokeLogger.cs)

```csharp
public sealed class NullSmokeLogger : ISmokeLogger
```

## Constructors

```csharp
public NullSmokeLogger()
```

## Properties

```csharp
public static NullSmokeLogger Instance { get; }
```

## Methods

```csharp
public void Log(SmokeLogLevel level, string category, string message)
```

## Related types

[`ISmokeLogger`](/reference/smoke-core/ismokelogger/), [`SmokeLogLevel`](/reference/smoke-core/smokeloglevel/)
