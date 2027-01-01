---
title: "NetworkDelivery"
description: "How a message travels."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkEvent.cs)

How a message travels.

```csharp
public enum NetworkDelivery : byte
```

## Values

- `Unreliable = 0`: Sent once. The message may be lost. The receiver drops duplicates and messages older than one it already has.
- `ReliableOrdered = 1`: Resent until acknowledged, and received once, in the order sent.
