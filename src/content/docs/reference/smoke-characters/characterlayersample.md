---
title: "CharacterLayerSample"
description: "Public struct in Smoke.Characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/CharacterAnimator.cs)

```csharp
public readonly struct CharacterLayerSample : IEquatable<CharacterLayerSample>
```

## Constructors

```csharp
public CharacterLayerSample(int Clip, float Time, float Weight)
```

## Properties

```csharp
public int Clip { get; init; }
public float Time { get; init; }
public float Weight { get; init; }
```

## Operators

```csharp
public static bool operator !=(CharacterLayerSample left, CharacterLayerSample right)
public static bool operator ==(CharacterLayerSample left, CharacterLayerSample right)
```
