---
title: "ProceduralRecoilSpring"
description: "Second-order spring-damper driving procedural kickback and muzzle recovery without weapon-specific animations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Combat`](/reference/smoke-combat/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Combat/ProceduralRecoilSpring.cs)

Second-order spring-damper driving procedural kickback and muzzle recovery without weapon-specific animations.

```csharp
public struct ProceduralRecoilSpring
```

## Fields

```csharp
public float LinearStiffness
public float LinearDamping
public float AngularStiffness
public float AngularDamping
```

## Properties

```csharp
public readonly Vector3 LinearOffset { get; }
public readonly Vector3 LinearVelocity { get; }
public readonly Vector3 AngularOffsetRadians { get; }
public readonly Vector3 AngularVelocityRadians { get; }
```

## Methods

```csharp
public void ApplyImpulse(Vector3 linearKick, Vector3 angularKickRadians)
public void Step(float simulationDeltaSeconds)
public void Reset()
public readonly Transform3 ToLocalTransform()
```

## Related types

[`Transform3`](/reference/smoke-mathematics/transform3/)
