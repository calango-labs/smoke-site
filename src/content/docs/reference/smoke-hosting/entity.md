---
title: "Entity"
description: "A handle into one append-only scene."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameScene.cs)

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

### Visible

```csharp
public bool Visible { get; set; }
```

Whether the entity and its attached parts are drawn. True when created. Toggle it to show and hide objects during play.

## Operators

```csharp
public static bool operator ==(Entity left, Entity right)
public static bool operator !=(Entity left, Entity right)
```
