---
title: "SceneMapMetadata"
description: "Optional data-driven world map, biome, weather, and save metadata on an authored SceneDocument."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

Optional data-driven world map, biome, weather, and save metadata on an authored [`SceneDocument`](/reference/smoke-assets/scenedocument/).

```csharp
public sealed record SceneMapMetadata : IEquatable<SceneMapMetadata>
```

## Constructors

### SceneMapMetadata(string?, string?, string?, string?, string?, string?, float?, float?)

```csharp
public SceneMapMetadata(string? MapId = null, string? DisplayName = null, string? DisplayNameEn = null, string? SaveFileName = null, string? GameplayScenePath = null, string? WeatherProfileId = null, float? LatitudeDegrees = null, float? DeclinationDegrees = null)
```

Optional data-driven world map, biome, weather, and save metadata on an authored [`SceneDocument`](/reference/smoke-assets/scenedocument/).

## Properties

```csharp
public string? MapId { get; init; }
public string? DisplayName { get; init; }
public string? DisplayNameEn { get; init; }
public string? SaveFileName { get; init; }
public string? GameplayScenePath { get; init; }
public string? WeatherProfileId { get; init; }
public float? LatitudeDegrees { get; init; }
public float? DeclinationDegrees { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneMapMetadata? left, SceneMapMetadata? right)
public static bool operator ==(SceneMapMetadata? left, SceneMapMetadata? right)
```
