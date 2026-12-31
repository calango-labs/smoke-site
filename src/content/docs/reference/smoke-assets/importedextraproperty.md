---
title: "ImportedExtraProperty"
description: "A bounded, immutable metadata entry extracted from glTF extras without retaining JsonElement."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ImportedScene.cs)

A bounded, immutable metadata entry extracted from glTF `extras` without retaining `JsonElement`.

```csharp
public readonly struct ImportedExtraProperty : IEquatable<ImportedExtraProperty>
```

## Constructors

### ImportedExtraProperty(string, ImportedExtraValueKind, string?, double, bool, Vector3)

```csharp
public ImportedExtraProperty(string Key, ImportedExtraValueKind Kind, string? StringValue = null, double NumberValue = 0, bool BooleanValue = false, Vector3 Vector3Value = default)
```

A bounded, immutable metadata entry extracted from glTF `extras` without retaining `JsonElement`.

## Properties

```csharp
public string Key { get; init; }
public ImportedExtraValueKind Kind { get; init; }
public string? StringValue { get; init; }
public double NumberValue { get; init; }
public bool BooleanValue { get; init; }
public Vector3 Vector3Value { get; init; }
```

## Methods

```csharp
public static ImportedExtraProperty FromString(string key, string value)
public static ImportedExtraProperty FromNumber(string key, double value)
public static ImportedExtraProperty FromBoolean(string key, bool value)
public static ImportedExtraProperty FromVector3(string key, Vector3 value)
```

## Operators

```csharp
public static bool operator !=(ImportedExtraProperty left, ImportedExtraProperty right)
public static bool operator ==(ImportedExtraProperty left, ImportedExtraProperty right)
```

## Related types

[`ImportedExtraValueKind`](/reference/smoke-assets/importedextravaluekind/)
