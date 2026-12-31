---
title: "CookedWorldMarkerSummary"
description: "Summary of a region portal or key marker stored in the world index for streaming decisions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets.World`](/reference/smoke-assets-world/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/World/CookedWorldDocuments.cs)

Summary of a region portal or key marker stored in the world index for streaming decisions.

```csharp
public sealed record CookedWorldMarkerSummary : IEquatable<CookedWorldMarkerSummary>
```

## Constructors

### CookedWorldMarkerSummary(string, string, SceneVector, string?, string?)

```csharp
public CookedWorldMarkerSummary(string SemanticId, string Role, SceneVector WorldPosition, string? TargetRegion = null, string? TargetPortal = null)
```

Summary of a region portal or key marker stored in the world index for streaming decisions.

## Properties

```csharp
public string SemanticId { get; init; }
public string Role { get; init; }
public SceneVector WorldPosition { get; init; }
public string? TargetRegion { get; init; }
public string? TargetPortal { get; init; }
```

## Operators

```csharp
public static bool operator !=(CookedWorldMarkerSummary? left, CookedWorldMarkerSummary? right)
public static bool operator ==(CookedWorldMarkerSummary? left, CookedWorldMarkerSummary? right)
```

## Related types

[`SceneVector`](/reference/smoke-assets/scenevector/)
