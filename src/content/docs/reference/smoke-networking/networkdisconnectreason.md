---
title: "NetworkDisconnectReason"
description: "Public enum in Smoke.Networking."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkEvent.cs)

```csharp
public enum NetworkDisconnectReason : byte
```

## Values

- `None = 0`
- `ClosedByLocal = 1`: This side called Disconnect.
- `ClosedByRemote = 2`: The other side called Disconnect or was disposed.
- `TimedOut = 3`
- `ServerFull = 4`
- `VersionMismatch = 5`
- `ServerShutdown = 6`
- `ProtocolError = 7`: The other side sent data that breaks the protocol.
- `ConfigurationMismatch = 8`: The replication or prediction settings of the two sides differ.
- `AuthenticationFailed = 9`: The server refused the client's credential, or the two sides hold different secrets.
- `HandshakeFailed = 10`: The peer could not prove that it derived the same keys: the handshake was altered, or the server is not the one the client expects.
