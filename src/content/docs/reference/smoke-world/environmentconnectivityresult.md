---
title: "EnvironmentConnectivityResult"
description: "Result of a connectivity query between two 3D environment volumes under a consumer channel rule."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/EnvironmentGraph3D.cs)

Result of a connectivity query between two 3D environment volumes under a consumer channel rule.

```csharp
public readonly struct EnvironmentConnectivityResult : IEquatable<EnvironmentConnectivityResult>
```

## Constructors

### EnvironmentConnectivityResult(bool, float, int, ulong)

```csharp
public EnvironmentConnectivityResult(bool IsConnected, float BestTransmission, int HopCount, ulong TopologyVersion)
```

Result of a connectivity query between two 3D environment volumes under a consumer channel rule.

## Properties

```csharp
public bool IsConnected { get; init; }
public float BestTransmission { get; init; }
public int HopCount { get; init; }
public ulong TopologyVersion { get; init; }
```

## Operators

```csharp
public static bool operator !=(EnvironmentConnectivityResult left, EnvironmentConnectivityResult right)
public static bool operator ==(EnvironmentConnectivityResult left, EnvironmentConnectivityResult right)
```
