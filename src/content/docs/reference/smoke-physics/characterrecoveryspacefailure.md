---
title: "CharacterRecoverySpaceFailure"
description: "Reason why a candidate character recovery position failed spatial validation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CharacterRecoverySpace.cs)

Reason why a candidate character recovery position failed spatial validation.

```csharp
public enum CharacterRecoverySpaceFailure : byte
```

## Values

- `None = 0`
- `InvalidInput = 1`
- `NoGround = 2`
- `SlopeTooSteep = 3`
- `BlockedByObstacle = 4`
