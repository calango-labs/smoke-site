---
title: "AnimationBindingException"
description: "Public class in Smoke.Assets."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/AnimationBinding.cs)

```csharp
public sealed class AnimationBindingException : IOException, ISerializable
```

## Constructors

```csharp
public AnimationBindingException(string code, string slot, string manifestPath, string message, string? packPath = null, string? clip = null, Exception? innerException = null)
```

## Properties

```csharp
public string Code { get; }
public string Slot { get; }
public string ManifestPath { get; }
public string? PackPath { get; }
public string? Clip { get; }
```
