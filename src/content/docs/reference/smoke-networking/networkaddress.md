---
title: "NetworkAddress"
description: "Identifies a peer of an IDatagramTransport."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/NetworkAddress.cs)

Identifies a peer of an [`IDatagramTransport`](/reference/smoke-networking/idatagramtransport/). Only the transport that made it knows what the bytes mean: a socket address, a relay's player identifier or a slot in memory. It is a value, so creating, copying and comparing it does not allocate.

```csharp
public readonly struct NetworkAddress : IEquatable<NetworkAddress>
```

## Constructors

### NetworkAddress(ReadOnlySpan&lt;byte>)

```csharp
public NetworkAddress(ReadOnlySpan<byte> bytes)
```

Copies the bytes that identify a peer. Addresses are equal when their bytes are equal.

- Throws `ArgumentOutOfRangeException`: There are more than [`NetworkAddress.MaxSize`](/reference/smoke-networking/networkaddress/) bytes.

## Fields

### MaxSize

```csharp
public const int MaxSize = 32
```

The most bytes an address holds.

## Properties

### Length

```csharp
public int Length { get; }
```

The number of bytes. Zero only for the default value, which identifies no peer.

## Methods

### FromId(ulong)

```csharp
public static NetworkAddress FromId(ulong id)
```

An address made of a 64-bit identifier, little endian.

### TryGetId(out ulong)

```csharp
public bool TryGetId(out ulong id)
```

Reads the identifier of an address of eight bytes, as [`NetworkAddress.FromId`](/reference/smoke-networking/networkaddress/) makes.

### CopyTo(Span&lt;byte>)

```csharp
public void CopyTo(Span<byte> destination)
```

Copies the [`NetworkAddress.Length`](/reference/smoke-networking/networkaddress/) bytes.

- Throws `ArgumentException`: The destination is too small.

### ToString()

```csharp
public override string ToString()
```

The bytes in hexadecimal.

## Operators

```csharp
public static bool operator ==(NetworkAddress left, NetworkAddress right)
public static bool operator !=(NetworkAddress left, NetworkAddress right)
```
