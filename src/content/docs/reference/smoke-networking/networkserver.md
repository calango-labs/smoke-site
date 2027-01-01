---
title: "NetworkServer"
description: "Accepts clients and exchanges messages with them, over UDP unless given another transport."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkServer.cs)

Accepts clients and exchanges messages with them, over UDP unless given another transport. Call [`NetworkServer.Update`](/reference/smoke-networking/networkserver/) regularly, then read [`NetworkServer.TryReceive`](/reference/smoke-networking/networkserver/) until it returns false. The server starts no threads and is not thread safe.

```csharp
public sealed class NetworkServer : IDisposable
```

Traffic is always encrypted. A server keeps no state for an address, and does no public key work for it, until the client proves it receives datagrams there. Without an [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/) it accepts every client.

## Constructors

### NetworkServer(NetworkOptions, IPEndPoint, INetworkAuthenticator?, NetworkServerKey?)

```csharp
public NetworkServer(NetworkOptions options, IPEndPoint endPoint, INetworkAuthenticator? authenticator = null, NetworkServerKey? key = null)
```

Binds a UDP socket. Use port 0 to let the system choose one.

- `options`: Settings shared with the clients.
- `endPoint`: The address to listen on.
- `authenticator`: Decides which clients join. Null to accept all.
- `key`: The key clients may pin. The caller keeps and disposes it.

### NetworkServer(NetworkOptions, IDatagramTransport, INetworkAuthenticator?, NetworkServerKey?)

```csharp
public NetworkServer(NetworkOptions options, IDatagramTransport transport, INetworkAuthenticator? authenticator = null, NetworkServerKey? key = null)
```

Accepts clients through a transport, which the server then owns.

- Throws `ArgumentOutOfRangeException`: The transport carries less than [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/) bytes.

## Properties

### LocalEndPoint

```csharp
public IPEndPoint? LocalEndPoint { get; }
```

The bound end point over UDP, or null with another transport.

Signatures without a description:

```csharp
public int ConnectionCount { get; }
```

## Methods

### Update(TimeSpan)

```csharp
public void Update(TimeSpan elapsed)
```

Receives pending datagrams, drops silent clients and sends what is due.

- `elapsed`: The time since the previous call.

### Send(int, ReadOnlySpan&lt;byte>, NetworkDelivery)

```csharp
public bool Send(int connectionId, ReadOnlySpan<byte> data, NetworkDelivery delivery)
```

Sends a message to one client.

- Returns: False when the client is not connected, or when too much reliable data is unacknowledged. Nothing is sent then.
- Throws `ArgumentOutOfRangeException`: The message is larger than its delivery allows.

### Disconnect(int)

```csharp
public bool Disconnect(int connectionId)
```

Removes a client. Unacknowledged reliable messages are not delivered.

### TryGetPlayer(int, out NetworkPlayer)

```csharp
public bool TryGetPlayer(int connectionId, out NetworkPlayer player)
```

Who a connected client is, as the authenticator established. The default value without an authenticator.

### TryGetAddress(int, out NetworkAddress)

```csharp
public bool TryGetAddress(int connectionId, out NetworkAddress address)
```

The transport address of a connected client, for example a relay's player identifier.

### GetRoundTripTime(int)

```csharp
public TimeSpan GetRoundTripTime(int connectionId)
```

The measured round trip time to a client, or zero before the first measurement.

### Dispose()

```csharp
public void Dispose()
```

Tells the clients that the server is shutting down and disposes the transport.

Signatures without a description:

```csharp
public bool TryReceive(out NetworkEvent networkEvent)
```

## Related types

[`IDatagramTransport`](/reference/smoke-networking/idatagramtransport/), [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/), [`NetworkAddress`](/reference/smoke-networking/networkaddress/), [`NetworkDelivery`](/reference/smoke-networking/networkdelivery/), [`NetworkEvent`](/reference/smoke-networking/networkevent/), [`NetworkOptions`](/reference/smoke-networking/networkoptions/), [`NetworkPlayer`](/reference/smoke-networking/networkplayer/), [`NetworkServerKey`](/reference/smoke-networking/networkserverkey/)
