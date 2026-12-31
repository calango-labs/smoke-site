---
title: "SceneBox"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

```csharp
public sealed record SceneBox : IEquatable<SceneBox>
```

## Constructors

```csharp
public SceneBox(SceneVector Center, SceneVector Size)
```

## Properties

```csharp
public SceneVector Center { get; init; }
public SceneVector Size { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneBox? left, SceneBox? right)
public static bool operator ==(SceneBox? left, SceneBox? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/)
