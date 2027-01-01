---
title: "NetworkEvent"
description: "Something that happened on a server or client, read with TryReceive."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkEvent.cs)

Something that happened on a server or client, read with TryReceive.

```csharp
public readonly struct NetworkEvent
```

## Properties

### ConnectionId

```csharp
public int ConnectionId { get; }
```

The client on a server. A server never reuses an identifier. Always 0 on a client.

### Delivery

```csharp
public NetworkDelivery Delivery { get; }
```

How a [`NetworkEventType.Message`](/reference/smoke-networking/networkeventtype/) travelled.

### Reason

```csharp
public NetworkDisconnectReason Reason { get; }
```

Why a [`NetworkEventType.Disconnected`](/reference/smoke-networking/networkeventtype/) event happened.

### Data

```csharp
public ReadOnlyMemory<byte> Data { get; }
```

The message. The transport reuses this memory, so it is valid only until the next call to TryReceive.

Signatures without a description:

```csharp
public NetworkEventType Type { get; }
```

## Related types

[`NetworkDelivery`](/reference/smoke-networking/networkdelivery/), [`NetworkDisconnectReason`](/reference/smoke-networking/networkdisconnectreason/), [`NetworkEventType`](/reference/smoke-networking/networkeventtype/)
