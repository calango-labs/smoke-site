---
title: "SceneImpostor"
description: "A baked octahedral impostor that replaces the entity's model from SwitchMeters to the camera."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/SceneDocument.cs)

A baked octahedral impostor that replaces the entity's model from `SwitchMeters` to the camera.

```csharp
public sealed record SceneImpostor : IEquatable<SceneImpostor>
```

## Constructors

### SceneImpostor(string, float)

```csharp
public SceneImpostor(string Model, float SwitchMeters)
```

A baked octahedral impostor that replaces the entity's model from `SwitchMeters` to the camera.

## Properties

```csharp
public string Model { get; init; }
public float SwitchMeters { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneImpostor? left, SceneImpostor? right)
public static bool operator ==(SceneImpostor? left, SceneImpostor? right)
```
