---
title: "RenderingResourcesInspection"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public sealed record RenderingResourcesInspection : IEquatable<RenderingResourcesInspection>
```

## Constructors

```csharp
public RenderingResourcesInspection(bool Available, string? UnavailableReason, DirectionalLight? PrimaryLight, int LocalLightCount, ShadowStateInspection? Shadows, IReadOnlyList<MaterialResourceInspection> Materials, IReadOnlyList<TextureResourceInspection> Textures)
```

## Properties

```csharp
public bool Available { get; init; }
public string? UnavailableReason { get; init; }
public DirectionalLight? PrimaryLight { get; init; }
public int LocalLightCount { get; init; }
public ShadowStateInspection? Shadows { get; init; }
public IReadOnlyList<MaterialResourceInspection> Materials { get; init; }
public IReadOnlyList<TextureResourceInspection> Textures { get; init; }
```

## Operators

```csharp
public static bool operator !=(RenderingResourcesInspection? left, RenderingResourcesInspection? right)
public static bool operator ==(RenderingResourcesInspection? left, RenderingResourcesInspection? right)
```

## Related types

[`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`MaterialResourceInspection`](/reference/smoke-inspection/materialresourceinspection/), [`ShadowStateInspection`](/reference/smoke-inspection/shadowstateinspection/), [`TextureResourceInspection`](/reference/smoke-inspection/textureresourceinspection/)
