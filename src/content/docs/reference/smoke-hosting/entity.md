---
title: "Entity"
description: "A handle into one append-only scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/GameScene.cs)

A handle into one append-only scene. Copies share the same transform.

```csharp
public readonly struct Entity : IEquatable<Entity>
```

## Properties

### IsValid

```csharp
public bool IsValid { get; }
```

Whether this handle came from a scene. False for a default value, whose other members cannot be used.

### Position

```csharp
public Vector3 Position { get; set; }
```

The world-space position. Must be finite. Can change at any time, including after the scene is sealed. The change appears on the next draw and moves attached parts too.

### Orientation

```csharp
public Quaternion Orientation { get; set; }
```

World rotation of the entity and its attached parts, stored normalized. Defaults to `Identity`. The first non-default orientation or scale set after sealing may allocate once.

- Throws `ArgumentOutOfRangeException`: The quaternion is non-finite or has a near-zero norm.

### Scale

```csharp
public Vector3 Scale { get; set; }
```

Multiplier applied over each part's [`MeshVisual.Scale`](/reference/smoke-hosting/meshvisual/) and attachment offset. Defaults to `One`. The first non-default orientation or scale set after sealing may allocate once.

- Throws `ArgumentOutOfRangeException`: An axis is non-finite or not positive.

### Visible

```csharp
public bool Visible { get; set; }
```

Whether the entity and its attached parts are drawn. True when created. Toggle it to show and hide objects during play.

## Methods

### ResetMotion()

```csharp
public void ResetMotion()
```

Starts a new motion history on the next draw, so motion blur and temporal filtering do not connect the old place to the new one. Call it after a teleport or respawn. It covers the entity and its attached parts. The first call after sealing may allocate once.

## Operators

```csharp
public static bool operator ==(Entity left, Entity right)
public static bool operator !=(Entity left, Entity right)
```
