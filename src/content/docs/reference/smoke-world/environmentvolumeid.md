---
title: "EnvironmentVolumeId"
description: "Stable identifier of a 3D environment volume."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/EnvironmentGraph3D.cs)

Stable identifier of a 3D environment volume. [`EnvironmentVolumeId.Exterior`](/reference/smoke-world/environmentvolumeid/) (`0`) represents open exterior space.

```csharp
public readonly struct EnvironmentVolumeId : IEquatable<EnvironmentVolumeId>
```

## Constructors

### EnvironmentVolumeId(int)

```csharp
public EnvironmentVolumeId(int Value)
```

Stable identifier of a 3D environment volume. [`EnvironmentVolumeId.Exterior`](/reference/smoke-world/environmentvolumeid/) (`0`) represents open exterior space.

## Properties

```csharp
public int Value { get; init; }
public static EnvironmentVolumeId Exterior { get; }
public bool IsExterior { get; }
```

## Operators

```csharp
public static bool operator !=(EnvironmentVolumeId left, EnvironmentVolumeId right)
public static bool operator ==(EnvironmentVolumeId left, EnvironmentVolumeId right)
```
