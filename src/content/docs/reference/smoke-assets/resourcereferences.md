---
title: "ResourceReferences"
description: "Tracks references independently of the caller's resource-retirement policy."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/ResourceReferences.cs)

Tracks references independently of the caller's resource-retirement policy.

```csharp
public struct ResourceReferences
```

## Properties

```csharp
public readonly int Count { get; }
```

## Methods

```csharp
public void Acquire()
public bool Release()
```
