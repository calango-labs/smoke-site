---
title: "NetworkClient"
description: "Connects to a NetworkServer, over UDP unless given another transport."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkClient.cs)

Connects to a [`NetworkServer`](/reference/smoke-networking/networkserver/), over UDP unless given another transport. Call [`NetworkClient.Update`](/reference/smoke-networking/networkclient/) regularly, then read [`NetworkClient.TryReceive`](/reference/smoke-networking/networkclient/) until it returns false. The client starts no threads and is not thread safe.

```csharp
public sealed class NetworkClient : IDisposable
```

Traffic is always encrypted. Only [`ConnectCredentials`](/reference/smoke-networking/connectcredentials/) tell an impostor from the server.

## Constructors

### NetworkClient(NetworkOptions)

```csharp
public NetworkClient(NetworkOptions options)
```

Connects over UDP, with a socket opened by [`NetworkClient.Connect`](/reference/smoke-networking/networkclient/).

### NetworkClient(NetworkOptions, IDatagramTransport)

```csharp
public NetworkClient(NetworkOptions options, IDatagramTransport transport)
```

Connects through a transport, which the client then owns and keeps across connections.

- Throws `ArgumentOutOfRangeException`: The transport carries less than [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/) bytes.

## Properties

### RoundTripTime

```csharp
public TimeSpan RoundTripTime { get; }
```

The measured round trip time, or zero before the first measurement.

Signatures without a description:

```csharp
public NetworkClientState State { get; }
```

## Methods

### Connect(IPEndPoint, ConnectCredentials?)

```csharp
public void Connect(IPEndPoint server, ConnectCredentials? credentials = null)
```

Starts connecting over UDP. A later [`NetworkEventType.Connected`](/reference/smoke-networking/networkeventtype/) or [`NetworkEventType.Disconnected`](/reference/smoke-networking/networkeventtype/) event reports the result.

- Throws `InvalidOperationException`: The client uses a transport other than UDP, or is not disconnected.

### Connect(NetworkAddress, ConnectCredentials?)

```csharp
public void Connect(NetworkAddress server, ConnectCredentials? credentials = null)
```

Starts connecting to a server as the client's transport identifies it.

- Throws `InvalidOperationException`: The client was created without a transport, or is not disconnected.

### Update(TimeSpan)

```csharp
public void Update(TimeSpan elapsed)
```

Receives pending datagrams, detects a silent server and sends what is due.

- `elapsed`: The time since the previous call.

### Send(ReadOnlySpan&lt;byte>, NetworkDelivery)

```csharp
public bool Send(ReadOnlySpan<byte> data, NetworkDelivery delivery)
```

Sends a message to the server.

- Returns: False when not connected, or when too much reliable data is unacknowledged. Nothing is sent then.
- Throws `ArgumentOutOfRangeException`: The message is larger than its delivery allows.

### Disconnect()

```csharp
public void Disconnect()
```

Leaves the server. Unacknowledged reliable messages are not delivered.

Signatures without a description:

```csharp
public bool TryReceive(out NetworkEvent networkEvent)
public void Dispose()
```

## Related types

[`ConnectCredentials`](/reference/smoke-networking/connectcredentials/), [`IDatagramTransport`](/reference/smoke-networking/idatagramtransport/), [`NetworkAddress`](/reference/smoke-networking/networkaddress/), [`NetworkClientState`](/reference/smoke-networking/networkclientstate/), [`NetworkDelivery`](/reference/smoke-networking/networkdelivery/), [`NetworkEvent`](/reference/smoke-networking/networkevent/), [`NetworkOptions`](/reference/smoke-networking/networkoptions/)
