---
title: "MaterialResourceInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record MaterialResourceInspection : IEquatable<MaterialResourceInspection>
```

## Constructors

```csharp
public MaterialResourceInspection(string Id, ResourceLoadState State, bool UsesFallbackTexture, string? BaseColorTextureId = null, string? Detail = null)
```

## Properties

```csharp
public string Id { get; init; }
public ResourceLoadState State { get; init; }
public bool UsesFallbackTexture { get; init; }
public string? BaseColorTextureId { get; init; }
public string? Detail { get; init; }
```

## Operators

```csharp
public static bool operator !=(MaterialResourceInspection? left, MaterialResourceInspection? right)
public static bool operator ==(MaterialResourceInspection? left, MaterialResourceInspection? right)
```

## Related types

[`ResourceLoadState`](/reference/smoke-inspection/resourceloadstate/)
