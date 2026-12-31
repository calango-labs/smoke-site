---
title: "CookedExtraProperty"
description: "Serializable typed metadata property stored on a cooked region entity without JsonElement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Serializable typed metadata property stored on a cooked region entity without JsonElement.

```csharp
public sealed record CookedExtraProperty : IEquatable<CookedExtraProperty>
```

## Constructors

### CookedExtraProperty(string, string, string?, double?, bool?, SceneVector?)

```csharp
public CookedExtraProperty(string Key, string Kind, string? StringValue = null, double? NumberValue = null, bool? BooleanValue = null, SceneVector? Vector3Value = null)
```

Serializable typed metadata property stored on a cooked region entity without JsonElement.

## Properties

```csharp
public string Key { get; init; }
public string Kind { get; init; }
public string? StringValue { get; init; }
public double? NumberValue { get; init; }
public bool? BooleanValue { get; init; }
public SceneVector? Vector3Value { get; init; }
```

## Operators

```csharp
public static bool operator !=(CookedExtraProperty? left, CookedExtraProperty? right)
public static bool operator ==(CookedExtraProperty? left, CookedExtraProperty? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/)
