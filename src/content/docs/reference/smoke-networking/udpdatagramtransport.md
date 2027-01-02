---
title: "UdpDatagramTransport"
description: "A non-blocking UDP socket, the transport that NetworkServer and NetworkClient use by default."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/UdpDatagramTransport.cs)

A non-blocking UDP socket, the transport that [`NetworkServer`](/reference/smoke-networking/networkserver/) and [`NetworkClient`](/reference/smoke-networking/networkclient/) use by default.

```csharp
public sealed class UdpDatagramTransport : IDatagramTransport, IDisposable
```

## Constructors

### UdpDatagramTransport(IPEndPoint)

```csharp
public UdpDatagramTransport(IPEndPoint localEndPoint)
```

Binds a socket. Use port 0 to let the system choose one.

## Properties

### LocalEndPoint

```csharp
public IPEndPoint LocalEndPoint { get; }
```

The bound address and port.

### MaxDatagramSize

```csharp
public int MaxDatagramSize { get; }
```

The largest datagram the transport carries. It must be at least [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/), or the server or client rejects the transport. A link with a smaller limit has to split datagrams itself.

## Methods

### GetAddress(IPEndPoint)

```csharp
public static NetworkAddress GetAddress(IPEndPoint endPoint)
```

The address of an IP end point, to compare with or send to.

### GetEndPoint(in NetworkAddress)

```csharp
public static IPEndPoint GetEndPoint(in NetworkAddress address)
```

The IP end point of an address made by this transport.

- Throws `ArgumentException`: The address is not a UDP address.

### TryReceive(Span&lt;byte>, out NetworkAddress, out int)

```csharp
public bool TryReceive(Span<byte> buffer, out NetworkAddress from, out int length)
```

Takes one pending datagram.

- `buffer`: Receives the datagram. It holds at least [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/) bytes. Drop a datagram that does not fit.
- `from`: The sender.
- `length`: The number of bytes written. The caller ignores an empty or oversized datagram.
- Returns: False when nothing is pending.

Signatures without a description:

```csharp
public void Send(ReadOnlySpan<byte> datagram, in NetworkAddress to)
public void Dispose()
```

## Related types

[`IDatagramTransport`](/reference/smoke-networking/idatagramtransport/), [`NetworkAddress`](/reference/smoke-networking/networkaddress/)
