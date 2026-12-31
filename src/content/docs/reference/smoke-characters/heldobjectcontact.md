---
title: "HeldObjectContact"
description: "Independent per-actor contact state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/HeldObjectContact.cs)

Independent per-actor contact state. The caller supplies a stable attachment key and rates per second.

```csharp
public struct HeldObjectContact
```

## Properties

```csharp
public readonly float SupportWeight { get; }
```

## Methods

### Place(in Transform3, in Transform3)

```csharp
public static Transform3 Place(in Transform3 localAnchor, in Transform3 hand)
```

Place the local anchor at the primary hand. Assumes rigid or uniformly scaled frames.

Signatures without a description:

```csharp
public void Reset()
public float Update(int attachment, bool useSupport, bool blend, float elapsed, float acquireRate, float releaseRate)
public static float Advance(float weight, bool useSupport, float elapsed, float acquireRate, float releaseRate)
```

## Related types

[`Transform3`](/reference/smoke-mathematics/transform3/)
