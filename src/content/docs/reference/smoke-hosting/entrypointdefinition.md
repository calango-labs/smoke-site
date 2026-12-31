---
title: "EntryPointDefinition"
description: "Stable authored entry point inside a stage with world position and orientation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/StageProgression.cs)

Stable authored entry point inside a stage with world position and orientation.

```csharp
public readonly struct EntryPointDefinition : IEquatable<EntryPointDefinition>
```

## Constructors

```csharp
public EntryPointDefinition(string entryId, Vector3 position, Quaternion orientation)
```

## Properties

```csharp
public string EntryId { get; }
public Vector3 Position { get; }
public Quaternion Orientation { get; }
```

## Operators

```csharp
public static bool operator !=(EntryPointDefinition left, EntryPointDefinition right)
public static bool operator ==(EntryPointDefinition left, EntryPointDefinition right)
```
