---
title: "MapPointerCommand"
description: "Public struct in Smoke.UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/WorldMapNavigation.cs)

```csharp
public readonly struct MapPointerCommand : IEquatable<MapPointerCommand>
```

## Constructors

```csharp
public MapPointerCommand(MapPointerCommandKind Kind, Vector2 Position = default, float Scroll = 0)
```

## Properties

```csharp
public MapPointerCommandKind Kind { get; init; }
public Vector2 Position { get; init; }
public float Scroll { get; init; }
```

## Operators

```csharp
public static bool operator !=(MapPointerCommand left, MapPointerCommand right)
public static bool operator ==(MapPointerCommand left, MapPointerCommand right)
```

## Related types

[`MapPointerCommandKind`](/reference/smoke-ui/mappointercommandkind/)
