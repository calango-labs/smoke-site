---
title: "IDatagramTransport"
description: "Carries datagrams for a NetworkServer or a NetworkClient."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/IDatagramTransport.cs)

Carries datagrams for a [`NetworkServer`](/reference/smoke-networking/networkserver/) or a [`NetworkClient`](/reference/smoke-networking/networkclient/). Implement it to replace UDP, for example with a relay or an in-process link.

```csharp
public interface IDatagramTransport : IDisposable
```

Delivery is unreliable. A datagram may be lost, duplicated, delayed or reordered, and the caller recovers from all of these. A datagram that arrives should arrive whole and unchanged. A damaged one can break the connection.

No method may block or wait for the network. The server or client calls them on the thread that calls it, one at a time, so an implementation needs no locks of its own unless it shares state with another thread. Do not call the server or client from inside them. A network failure is reported as loss, not as an exception. An exception reaches whoever called the server or client.

The server or client that receives a transport owns it and disposes it once, after its last call. One transport serves one server or client.

A peer must have the same [`NetworkAddress`](/reference/smoke-networking/networkaddress/) in every datagram, and a client must see the server under the address it connected to. A server keeps no state for an address until a datagram it sent there is answered.

## Properties

### MaxDatagramSize

```csharp
int MaxDatagramSize { get; }
```

The largest datagram the transport carries. It must be at least [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/), or the server or client rejects the transport. A link with a smaller limit has to split datagrams itself.

## Methods

### TryReceive(Span&lt;byte>, out NetworkAddress, out int)

```csharp
bool TryReceive(Span<byte> buffer, out NetworkAddress from, out int length)
```

Takes one pending datagram.

- `buffer`: Receives the datagram. It holds at least [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/) bytes. Drop a datagram that does not fit.
- `from`: The sender.
- `length`: The number of bytes written. The caller ignores an empty or oversized datagram.
- Returns: False when nothing is pending.

### Send(ReadOnlySpan&lt;byte>, in NetworkAddress)

```csharp
void Send(ReadOnlySpan<byte> datagram, in NetworkAddress to)
```

Sends or silently loses a datagram of at most [`NetworkOptions.MaxDatagramSize`](/reference/smoke-networking/networkoptions/) bytes.

- `datagram`: The caller reuses this memory, so copy whatever is sent later.
- `to`: The receiver.

## Related types

[`NetworkAddress`](/reference/smoke-networking/networkaddress/)
