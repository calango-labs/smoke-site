---
title: "EncounterSpawnCallback"
description: "Consumer callback to spawn one participant for an encounter wave."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/EncounterDirector.cs)

Consumer callback to spawn one participant for an encounter wave. Returns false if spawn failed or budget unavailable.

```csharp
public delegate bool EncounterSpawnCallback(int encounterId, int waveId, EncounterParticipantHandle handle)
```

## Constructors

```csharp
public EncounterSpawnCallback(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(int encounterId, int waveId, EncounterParticipantHandle handle)
public virtual IAsyncResult BeginInvoke(int encounterId, int waveId, EncounterParticipantHandle handle, AsyncCallback callback, object @object)
public virtual bool EndInvoke(IAsyncResult result)
```

## Related types

[`EncounterParticipantHandle`](/reference/smoke-world/encounterparticipanthandle/)
