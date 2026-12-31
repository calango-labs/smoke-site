---
title: "ScenePlacement"
description: "One authored entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

One authored entity. Parent indices refer to earlier entities in the document.

```csharp
public sealed record ScenePlacement : IEquatable<ScenePlacement>
```

## Constructors

### ScenePlacement(string)

```csharp
public ScenePlacement(string Name)
```

One authored entity. Parent indices refer to earlier entities in the document.

## Properties

### GroundContacts

```csharp
public SceneVector[]? GroundContacts { get; init; }
```

One local ground contact, or three points defining the prop's base.

Signatures without a description:

```csharp
public string Name { get; init; }
public SceneHlodGroup? Hlod { get; init; }
public SceneImpostor? Impostor { get; init; }
public int? Parent { get; init; }
public string? Model { get; init; }
public string? TerrainDataModel { get; init; }
public string? ScatterModel { get; init; }
public string? GrassModel { get; init; }
public SceneGrassField? GrassField { get; init; }
public string? DeformableModel { get; init; }
public SceneVector Position { get; init; }
public SceneVector RotationDegrees { get; init; }
public SceneVector Scale { get; init; }
public SceneBox? Collider { get; init; }
public SceneVehicleResistance? VehicleResistance { get; init; }
public string? Behavior { get; init; }
public bool? CastsShadow { get; init; }
public SceneWaterBasin? WaterBasin { get; init; }
[JsonIgnore]
public Matrix4x4 LocalTransform { get; }
```

## Operators

```csharp
public static bool operator !=(ScenePlacement? left, ScenePlacement? right)
public static bool operator ==(ScenePlacement? left, ScenePlacement? right)
```

## Related types

[`SceneBox`](/reference/smoke-assets/scenebox/), [`SceneGrassField`](/reference/smoke-assets/scenegrassfield/), [`SceneHlodGroup`](/reference/smoke-assets/scenehlodgroup/), [`SceneImpostor`](/reference/smoke-assets/sceneimpostor/), [`SceneVector`](/reference/smoke-assets/scenevector/), [`SceneVehicleResistance`](/reference/smoke-assets/scenevehicleresistance/), [`SceneWaterBasin`](/reference/smoke-assets/scenewaterbasin/)
