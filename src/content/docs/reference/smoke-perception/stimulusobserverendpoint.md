---
title: "StimulusObserverEndpoint"
description: "Observer endpoint registered for spatial broadphase filtering during stimulus propagation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/StimulusPropagator.cs)

Observer endpoint registered for spatial broadphase filtering during stimulus propagation.

```csharp
public readonly struct StimulusObserverEndpoint : IEquatable<StimulusObserverEndpoint>
```

## Constructors

### StimulusObserverEndpoint(int, Vector3, bool)

```csharp
public StimulusObserverEndpoint(int ObserverIndex, Vector3 WorldPosition, bool IsActive = true)
```

Observer endpoint registered for spatial broadphase filtering during stimulus propagation.

## Properties

```csharp
public int ObserverIndex { get; init; }
public Vector3 WorldPosition { get; init; }
public bool IsActive { get; init; }
```

## Operators

```csharp
public static bool operator !=(StimulusObserverEndpoint left, StimulusObserverEndpoint right)
public static bool operator ==(StimulusObserverEndpoint left, StimulusObserverEndpoint right)
```
