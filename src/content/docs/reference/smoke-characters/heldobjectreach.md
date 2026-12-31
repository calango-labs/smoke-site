---
title: "HeldObjectReach"
description: "Public class in Smoke.Characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/HeldObjectReach.cs)

```csharp
public static class HeldObjectReach
```

## Methods

### Fit(Vector3, in HandReach, in HandReach, Vector3, float, float)

```csharp
public static Vector3 Fit(Vector3 requested, in HandReach main, in HandReach support, Vector3 supportFromMain, float supportWeight, float maxCorrection)
```

Best-effort rigid translation. Incompatible limits prioritize the main hand before blending and capping.

## Related types

[`HandReach`](/reference/smoke-characters/handreach/)
