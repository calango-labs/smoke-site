---
title: "TriggerOverlapEvent"
description: "Zero-allocation overlap event emitted during PhysicsWorld.Step for volumetric trigger colliders."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/TriggerOverlapEvent.cs)

Zero-allocation overlap event emitted during [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/) for volumetric trigger colliders.

```csharp
public readonly struct TriggerOverlapEvent : IEquatable<TriggerOverlapEvent>
```

## Constructors

### TriggerOverlapEvent(PhysicsStaticId, TriggerZoneKind, uint, PhysicsBodyId?, CharacterController?)

```csharp
public TriggerOverlapEvent(PhysicsStaticId TriggerStaticId, TriggerZoneKind ZoneKind, uint UserTag, PhysicsBodyId? Body, CharacterController? Character)
```

Zero-allocation overlap event emitted during [`PhysicsWorld.Step`](/reference/smoke-physics/physicsworld/) for volumetric trigger colliders.

## Properties

```csharp
public PhysicsStaticId TriggerStaticId { get; init; }
public TriggerZoneKind ZoneKind { get; init; }
public uint UserTag { get; init; }
public PhysicsBodyId? Body { get; init; }
public CharacterController? Character { get; init; }
public bool IsCharacter { get; }
public bool IsDynamicBody { get; }
```

## Operators

```csharp
public static bool operator !=(TriggerOverlapEvent left, TriggerOverlapEvent right)
public static bool operator ==(TriggerOverlapEvent left, TriggerOverlapEvent right)
```

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsStaticId`](/reference/smoke-physics/physicsstaticid/), [`TriggerZoneKind`](/reference/smoke-physics/triggerzonekind/)
