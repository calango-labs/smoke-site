---
title: "NetworkServerKey"
description: "A server's long-term P-256 key."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/Security.cs)

A server's long-term P-256 key. Clients that know its public part detect an impostor.

```csharp
public sealed class NetworkServerKey : IDisposable
```

The caller disposes it, after every server that uses it.

## Fields

### PublicKeySize

```csharp
public const int PublicKeySize = 64
```

The size of [`NetworkServerKey.PublicKey`](/reference/smoke-networking/networkserverkey/).

## Properties

### PublicKey

```csharp
public ReadOnlyMemory<byte> PublicKey { get; }
```

The point to give to clients: X then Y, 32 bytes each.

## Methods

### ImportPkcs8(ReadOnlySpan&lt;byte>)

```csharp
public static NetworkServerKey ImportPkcs8(ReadOnlySpan<byte> data)
```

Reads a key written by [`NetworkServerKey.ExportPkcs8`](/reference/smoke-networking/networkserverkey/).

- Throws `CryptographicException`: The bytes are not a P-256 private key.

### ExportPkcs8()

```csharp
public byte[] ExportPkcs8()
```

The private key, unencrypted. Store it as a secret.

Signatures without a description:

```csharp
public static NetworkServerKey Create()
public void Dispose()
```
