---
title: "TextureResourceInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record TextureResourceInspection : IEquatable<TextureResourceInspection>
```

## Constructors

```csharp
public TextureResourceInspection(string Id, ResourceLoadState State, int? Width, int? Height, bool IsFallback, string? Detail = null)
```

## Properties

```csharp
public string Id { get; init; }
public ResourceLoadState State { get; init; }
public int? Width { get; init; }
public int? Height { get; init; }
public bool IsFallback { get; init; }
public string? Detail { get; init; }
```

## Operators

```csharp
public static bool operator !=(TextureResourceInspection? left, TextureResourceInspection? right)
public static bool operator ==(TextureResourceInspection? left, TextureResourceInspection? right)
```

## Related types

[`ResourceLoadState`](/reference/smoke-inspection/resourceloadstate/)
