---
title: "StaticModelSocket"
description: "Authored Socket_* attachment or emitter transform in the model's own space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/StaticModelAsset.cs)

Authored `Socket_*` attachment or emitter transform in the model's own space.

```csharp
public readonly struct StaticModelSocket : IEquatable<StaticModelSocket>
```

## Constructors

### StaticModelSocket(string, Vector3, Quaternion)

```csharp
public StaticModelSocket(string Name, Vector3 Position, Quaternion Orientation)
```

Authored `Socket_*` attachment or emitter transform in the model's own space.

## Properties

```csharp
public string Name { get; init; }
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(StaticModelSocket left, StaticModelSocket right)
public static bool operator ==(StaticModelSocket left, StaticModelSocket right)
```
