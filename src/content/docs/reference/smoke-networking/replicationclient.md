---
title: "ReplicationClient"
description: "Holds the entities a ReplicationServer sends to a NetworkClient."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ReplicationClient.cs)

Holds the entities a [`ReplicationServer`](/reference/smoke-networking/replicationserver/) sends to a [`NetworkClient`](/reference/smoke-networking/networkclient/). Create it before the client connects. [`NetworkClient.Update`](/reference/smoke-networking/networkclient/) drives it. After each update, read [`ReplicationClient.TryReceive`](/reference/smoke-networking/replicationclient/) until it returns false, then read the poses to draw. Spawns, and the reliable messages behind them, wait while too many events are unread. Replication is not thread safe.

```csharp
public sealed class ReplicationClient
```

Events report the latest state of the server, while [`ReplicationClient.TryGetPose`](/reference/smoke-networking/replicationclient/) trails it by [`ReplicationOptions.InterpolationDelay`](/reference/smoke-networking/replicationoptions/). Disconnecting despawns every entity.

## Constructors

```csharp
public ReplicationClient(NetworkClient client, ReplicationOptions? options = null)
```

## Properties

### ServerTick

```csharp
public uint ServerTick { get; }
```

The newest server tick received.

Signatures without a description:

```csharp
public int Count { get; }
```

## Methods

### TryGetPose(NetworkEntityId, out Vector3, out Quaternion)

```csharp
public bool TryGetPose(NetworkEntityId id, out Vector3 position, out Quaternion orientation)
```

The pose to draw now, blended between received states.

### TryGetLatest(NetworkEntityId, out NetworkEntityState)

```csharp
public bool TryGetLatest(NetworkEntityId id, out NetworkEntityState state)
```

The newest state received, for prediction and game logic.

### GetData(NetworkEntityId)

```csharp
public ReadOnlySpan<byte> GetData(NetworkEntityId id)
```

The game-defined bytes of the newest state, empty for an unknown entity. The memory is valid until the next [`NetworkClient.Update`](/reference/smoke-networking/networkclient/).

Signatures without a description:

```csharp
public bool TryReceive(out ReplicationEvent replicationEvent)
public bool Exists(NetworkEntityId id)
```

## Related types

[`NetworkClient`](/reference/smoke-networking/networkclient/), [`NetworkEntityId`](/reference/smoke-networking/networkentityid/), [`NetworkEntityState`](/reference/smoke-networking/networkentitystate/), [`ReplicationEvent`](/reference/smoke-networking/replicationevent/), [`ReplicationOptions`](/reference/smoke-networking/replicationoptions/)
