---
title: "SpatialSceneDump"
description: "Versioned spatial scene dump document serialized to camelCase JSON for AI and headless inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

Versioned spatial scene dump document serialized to camelCase JSON for AI and headless inspection.

```csharp
public sealed record SpatialSceneDump : IEquatable<SpatialSceneDump>
```

## Constructors

### SpatialSceneDump(int, SpatialEntityDump\[\])

```csharp
public SpatialSceneDump(int Version, SpatialEntityDump[] Entities)
```

Versioned spatial scene dump document serialized to camelCase JSON for AI and headless inspection.

## Fields

```csharp
public const int CurrentVersion = 1
```

## Properties

```csharp
public int Version { get; init; }
public SpatialEntityDump[] Entities { get; init; }
```

## Methods

```csharp
public static string ToJson(SpatialSceneDump dump)
```

## Operators

```csharp
public static bool operator !=(SpatialSceneDump? left, SpatialSceneDump? right)
public static bool operator ==(SpatialSceneDump? left, SpatialSceneDump? right)
```

## Related types

[`SpatialEntityDump`](/reference/smoke-assets/spatialentitydump/)
