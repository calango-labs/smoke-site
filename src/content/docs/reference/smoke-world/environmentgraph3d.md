---
title: "EnvironmentGraph3D"
description: "Opt-in 3D environment volume and mutable passage graph."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EnvironmentGraph3D.cs)

Opt-in 3D environment volume and mutable passage graph. Resolves 3D points against overlapping volumes with deterministic priority and explicit exterior fallback, evaluates cyclic connectivity using consumer-defined per-channel passage transmission rules (so vision, sound, and navigation remain independent), and invalidates cached results when passages change or regions are removed without rebuilding the entire world. Owned by a single simulation thread.

```csharp
public sealed class EnvironmentGraph3D
```

## Constructors

```csharp
public EnvironmentGraph3D()
```

## Properties

```csharp
public ulong TopologyVersion { get; }
public int VolumeCount { get; }
public int PassageCount { get; }
public int CacheHits { get; }
public int CacheMisses { get; }
```

## Methods

### RemoveRegion(int)

```csharp
public int RemoveRegion(int regionTag)
```

Removes all volumes and passages owned by `regionTag` without rebuilding the rest of the graph. Returns the number of removed volumes.

### LocateVolume(Vector3)

```csharp
public EnvironmentVolumeId LocateVolume(Vector3 worldPoint)
```

Resolves which 3D volume contains `worldPoint` using [`WorldVolume.Contains`](/reference/smoke-world/worldvolume/). Overlapping volumes are resolved deterministically by highest `Priority`, tie-breaking by lowest `Id`. Points outside all volumes resolve to [`EnvironmentVolumeId.Exterior`](/reference/smoke-world/environmentvolumeid/).

### QueryConnectivity(EnvironmentVolumeId, EnvironmentVolumeId, int, Func&lt;EnvironmentPassage3D, float>, int)

```csharp
public EnvironmentConnectivityResult QueryConnectivity(EnvironmentVolumeId from, EnvironmentVolumeId to, int channelKey, Func<EnvironmentPassage3D, float> evaluatePassageTransmission, int maxHops = 16)
```

Evaluates best transmission factor in `[0, 1]` between `from` and `to` across potentially cyclic passages using a consumer-supplied per-channel rule `evaluatePassageTransmission` (returning `0` if blocked, up to `1` if fully open). Results are cached per `(from, to, channelKey, maxHops)` and automatically invalidated on topology changes.

Signatures without a description:

```csharp
public EnvironmentVolumeId AddVolume(Vector3 center, Vector3 size, float reachBelow = 0, int priority = 0, int regionTag = 0)
public bool RemoveVolume(EnvironmentVolumeId volumeId)
public EnvironmentPassageId AddPassage(EnvironmentVolumeId volumeA, EnvironmentVolumeId volumeB, Vector3 portalPosition, ulong stateFlags = 0, int regionTag = 0)
public bool RemovePassage(EnvironmentPassageId passageId)
public bool SetPassageState(EnvironmentPassageId passageId, ulong stateFlags)
public bool TryGetPassage(EnvironmentPassageId passageId, out EnvironmentPassage3D passage)
```

## Related types

[`EnvironmentConnectivityResult`](/reference/smoke-world/environmentconnectivityresult/), [`EnvironmentPassage3D`](/reference/smoke-world/environmentpassage3d/), [`EnvironmentPassageId`](/reference/smoke-world/environmentpassageid/), [`EnvironmentVolumeId`](/reference/smoke-world/environmentvolumeid/)
