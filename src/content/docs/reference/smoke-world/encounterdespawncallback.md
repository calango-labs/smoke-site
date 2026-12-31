---
title: "EncounterDespawnCallback"
description: "Consumer callback to despawn an active participant (e.g."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/EncounterDirector.cs)

Consumer callback to despawn an active participant (e.g. on cancel or unload).

```csharp
public delegate void EncounterDespawnCallback(EncounterParticipantHandle handle)
```

## Constructors

```csharp
public EncounterDespawnCallback(object @object, nint method)
```

## Methods

```csharp
public virtual void Invoke(EncounterParticipantHandle handle)
public virtual IAsyncResult BeginInvoke(EncounterParticipantHandle handle, AsyncCallback callback, object @object)
public virtual void EndInvoke(IAsyncResult result)
```

## Related types

[`EncounterParticipantHandle`](/reference/smoke-world/encounterparticipanthandle/)
