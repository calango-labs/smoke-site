---
title: "ReplicationServer"
description: "Replicates entities to the clients of a NetworkServer."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/ReplicationServer.cs)

Replicates entities to the clients of a [`NetworkServer`](/reference/smoke-networking/networkserver/). Once per tick, update the server, set the state of the entities that moved or changed, and call [`ReplicationServer.Send`](/reference/smoke-networking/replicationserver/). Replication is not thread safe.

```csharp
public sealed class ReplicationServer
```

Spawns and despawns travel on the reliable stream of each connection, in order with the game's reliable messages sent before and after the [`ReplicationServer.Send`](/reference/smoke-networking/replicationserver/) that carried them. State travels in unreliable datagrams and only updates an entity that the reliable stream has spawned and not yet despawned on that client: a late datagram never creates an entity or brings one back. State may reach a client before its spawn; the client then leaves the datagram unacknowledged and the server sends that state again.

A client receives only what changed since the state it acknowledged. A client that joins late receives every live entity. An entity spawned and despawned between two calls to [`ReplicationServer.Send`](/reference/smoke-networking/replicationserver/) is never sent, and one despawned while its spawn waits for room reaches no client that did not have it.

## Constructors

```csharp
public ReplicationServer(NetworkServer server, ReplicationOptions? options = null)
```

## Properties

### Tick

```csharp
public uint Tick { get; }
```

The tick of the latest [`ReplicationServer.Send`](/reference/smoke-networking/replicationserver/).

Signatures without a description:

```csharp
public int Count { get; }
```

## Methods

### Spawn(ushort, Vector3, Quaternion, ReadOnlySpan&lt;byte>)

```csharp
public NetworkEntityId Spawn(ushort type, Vector3 position, Quaternion orientation, ReadOnlySpan<byte> data = default)
```

Adds an entity. `type` tells clients what to create.

- Throws `InvalidOperationException`: [`ReplicationOptions.MaxEntities`](/reference/smoke-networking/replicationoptions/) exist.

### Despawn(NetworkEntityId)

```csharp
public bool Despawn(NetworkEntityId id)
```

Removes an entity. Returns false when it does not exist.

### SetPose(NetworkEntityId, Vector3, Quaternion)

```csharp
public bool SetPose(NetworkEntityId id, Vector3 position, Quaternion orientation)
```

Moves an entity. Clients blend from the pose of an earlier tick. A pose that rounds to the sent one costs nothing.

### Teleport(NetworkEntityId, Vector3, Quaternion)

```csharp
public bool Teleport(NetworkEntityId id, Vector3 position, Quaternion orientation)
```

Moves an entity so that clients show the new pose without blending toward it.

### SetData(NetworkEntityId, ReadOnlySpan&lt;byte>)

```csharp
public bool SetData(NetworkEntityId id, ReadOnlySpan<byte> data)
```

Replaces the game-defined bytes of an entity.

### Send()

```csharp
public void Send()
```

Starts the next tick and sends each client what it lacks, up to its bytes per tick.

Signatures without a description:

```csharp
public bool Exists(NetworkEntityId id)
```

## Related types

[`NetworkEntityId`](/reference/smoke-networking/networkentityid/), [`NetworkServer`](/reference/smoke-networking/networkserver/), [`ReplicationOptions`](/reference/smoke-networking/replicationoptions/)
