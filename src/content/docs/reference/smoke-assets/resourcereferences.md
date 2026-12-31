---
title: "ResourceReferences"
description: "Tracks references independently of the caller's resource-retirement policy."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](/source/src/Smoke.Assets/ResourceReferences.cs)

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
