---
title: "ShaderFeatureDefinition"
description: "Describes one toggleable material shader feature bit with optional dependency and conflict masks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialShaderVariants.cs)

Describes one toggleable material shader feature bit with optional dependency and conflict masks.

```csharp
public readonly struct ShaderFeatureDefinition : IEquatable<ShaderFeatureDefinition>
```

## Constructors

### ShaderFeatureDefinition(string, int, ulong, ulong)

```csharp
public ShaderFeatureDefinition(string Name, int BitIndex, ulong RequiredMask = 0, ulong ConflictMask = 0)
```

Describes one toggleable material shader feature bit with optional dependency and conflict masks.

## Properties

```csharp
public string Name { get; init; }
public int BitIndex { get; init; }
public ulong RequiredMask { get; init; }
public ulong ConflictMask { get; init; }
```

## Operators

```csharp
public static bool operator !=(ShaderFeatureDefinition left, ShaderFeatureDefinition right)
public static bool operator ==(ShaderFeatureDefinition left, ShaderFeatureDefinition right)
```
