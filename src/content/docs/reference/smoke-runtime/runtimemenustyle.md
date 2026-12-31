---
title: "RuntimeMenuStyle"
description: "Menu palette in linear RGB with straight alpha."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](/source/src/Smoke.Runtime/RuntimeMenuPage.cs)

Menu palette in linear RGB with straight alpha.

```csharp
public readonly struct RuntimeMenuStyle : IEquatable<RuntimeMenuStyle>
```

## Constructors

### RuntimeMenuStyle(Vector4, Vector4, Vector4, Vector4, Vector4, Vector4, Vector4)

```csharp
public RuntimeMenuStyle(Vector4 Backdrop, Vector4 Panel, Vector4 Button, Vector4 SelectedButton, Vector4 Text, Vector4 Hint, Vector4 Accent)
```

Menu palette in linear RGB with straight alpha.

## Properties

```csharp
public Vector4 Backdrop { get; init; }
public Vector4 Panel { get; init; }
public Vector4 Button { get; init; }
public Vector4 SelectedButton { get; init; }
public Vector4 Text { get; init; }
public Vector4 Hint { get; init; }
public Vector4 Accent { get; init; }
public static RuntimeMenuStyle Default { get; }
```

## Operators

```csharp
public static bool operator !=(RuntimeMenuStyle left, RuntimeMenuStyle right)
public static bool operator ==(RuntimeMenuStyle left, RuntimeMenuStyle right)
```
