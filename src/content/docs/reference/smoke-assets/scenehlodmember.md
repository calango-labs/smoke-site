---
title: "SceneHlodMember"
description: "Grounded offset from the proxy and the source pose used for its bake."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

Grounded offset from the proxy and the source pose used for its bake.

```csharp
public sealed record SceneHlodMember : IEquatable<SceneHlodMember>
```

## Constructors

### SceneHlodMember(string, SceneVector, SceneVector, SceneVector)

```csharp
public SceneHlodMember(string Name, SceneVector Offset, SceneVector RotationDegrees, SceneVector Scale)
```

Grounded offset from the proxy and the source pose used for its bake.

## Properties

```csharp
public string Name { get; init; }
public SceneVector Offset { get; init; }
public SceneVector RotationDegrees { get; init; }
public SceneVector Scale { get; init; }
```

## Operators

```csharp
public static bool operator !=(SceneHlodMember? left, SceneHlodMember? right)
public static bool operator ==(SceneHlodMember? left, SceneHlodMember? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/)
