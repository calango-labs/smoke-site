---
title: "SceneHlodGroup"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneHlodGroup : IEquatable<SceneHlodGroup>
```

## Constructors

```csharp
public SceneHlodGroup(float SwitchMeters, SceneHlodMember[] Members)
```

## Properties

```csharp
public float SwitchMeters { get; init; }
public SceneHlodMember[] Members { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneHlodGroup? left, SceneHlodGroup? right)
public static bool operator ==(SceneHlodGroup? left, SceneHlodGroup? right)
```

## Related types

[`SceneHlodMember`](/reference/smoke-assets/scenehlodmember/)
