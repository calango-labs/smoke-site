---
title: "NavMeshFlags"
description: "Bitmask capability flags checked by NavMeshFilterConfig during queries."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/NavMeshArea.cs)

Bitmask capability flags checked by [`NavMeshFilterConfig`](/reference/smoke-navigation/navmeshfilterconfig/) during queries.

```csharp
[Flags]
public enum NavMeshFlags : ushort
```

## Values

- `None = 0`
- `Walk = 1`
- `Door = 2`
- `Hazard = 4`
- `Jump = 8`
- `All = 65535`
