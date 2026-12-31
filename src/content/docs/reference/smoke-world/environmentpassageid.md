---
title: "EnvironmentPassageId"
description: "Stable identifier of a mutable passage connecting two 3D environment volumes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/EnvironmentGraph3D.cs)

Stable identifier of a mutable passage connecting two 3D environment volumes.

```csharp
public readonly struct EnvironmentPassageId : IEquatable<EnvironmentPassageId>
```

## Constructors

### EnvironmentPassageId(int)

```csharp
public EnvironmentPassageId(int Value)
```

Stable identifier of a mutable passage connecting two 3D environment volumes.

## Properties

```csharp
public int Value { get; init; }
public static EnvironmentPassageId Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(EnvironmentPassageId left, EnvironmentPassageId right)
public static bool operator ==(EnvironmentPassageId left, EnvironmentPassageId right)
```
