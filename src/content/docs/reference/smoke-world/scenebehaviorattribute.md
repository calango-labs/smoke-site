---
title: "SceneBehaviorAttribute"
description: "Marks a scene behavior factory for compile-time discovery."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SceneBehaviorContracts.cs)

Marks a scene behavior factory for compile-time discovery.

```csharp
[AttributeUsage(AttributeTargets.Class|AttributeTargets.Struct, Inherited = false, AllowMultiple = false)]
public sealed class SceneBehaviorAttribute : Attribute
```

## Constructors

```csharp
public SceneBehaviorAttribute(string id)
```

## Properties

### DefaultModels

```csharp
public string[] DefaultModels { get; init; }
```

Model file stems (e.g. "prop\_cisterna\_base") that automatically bind to this behavior.

### DefaultNamePrefixes

```csharp
public string[] DefaultNamePrefixes { get; init; }
```

Entity name prefixes (e.g. "cisterna\_base") that automatically bind to this behavior.

Signatures without a description:

```csharp
public string Id { get; }
```
