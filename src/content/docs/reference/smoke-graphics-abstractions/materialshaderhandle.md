---
title: "MaterialShaderHandle"
description: "Typed handle identifying a registered custom material shader owned by an IViewportRenderer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MaterialShaders.cs)

Typed handle identifying a registered custom material shader owned by an [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/).

```csharp
public readonly struct MaterialShaderHandle : IEquatable<MaterialShaderHandle>
```

## Constructors

### MaterialShaderHandle(int)

```csharp
public MaterialShaderHandle(int Value)
```

Typed handle identifying a registered custom material shader owned by an [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/).

## Properties

```csharp
public int Value { get; init; }
public static MaterialShaderHandle Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(MaterialShaderHandle left, MaterialShaderHandle right)
public static bool operator ==(MaterialShaderHandle left, MaterialShaderHandle right)
```
