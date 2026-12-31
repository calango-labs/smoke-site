---
title: "RigClipBinding"
description: "Public struct in Smoke.Animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/RigAnimationProfile.cs)

```csharp
public readonly struct RigClipBinding : IEquatable<RigClipBinding>
```

## Constructors

```csharp
public RigClipBinding(int Id, string Name)
```

## Properties

```csharp
public int Id { get; init; }
public string Name { get; init; }
```

## Operators

```csharp
public static bool operator !=(RigClipBinding left, RigClipBinding right)
public static bool operator ==(RigClipBinding left, RigClipBinding right)
```
