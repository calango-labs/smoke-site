---
title: "ConnectCredentials"
description: "What a client proves when it connects, and whom it expects to reach."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Networking`](/reference/smoke-networking/), assembly `Smoke.Networking`, [source](/source/src/Smoke.Networking/Security.cs)

What a client proves when it connects, and whom it expects to reach. All parts are optional.

```csharp
public sealed class ConnectCredentials
```

[`NetworkClient`](/reference/smoke-networking/networkclient/) copies what it needs, so the caller can clear the arrays after connecting.

## Constructors

```csharp
public ConnectCredentials()
```

## Fields

### MaxDataSize

```csharp
public const int MaxDataSize = 1024
```

The most bytes [`ConnectCredentials.Data`](/reference/smoke-networking/connectcredentials/) holds.

### SecretSize

```csharp
public const int SecretSize = 32
```

The size of [`ConnectCredentials.Secret`](/reference/smoke-networking/connectcredentials/).

## Properties

### Data

```csharp
public ReadOnlyMemory<byte> Data { get; init; }
```

The bytes the server's [`INetworkAuthenticator`](/reference/smoke-networking/inetworkauthenticator/) receives, sent encrypted.

### Secret

```csharp
public ReadOnlyMemory<byte> Secret { get; init; }
```

A random key of [`ConnectCredentials.SecretSize`](/reference/smoke-networking/connectcredentials/) bytes that the server also learns from [`ConnectCredentials.Data`](/reference/smoke-networking/connectcredentials/). It is never sent. A connection succeeds only when both sides hold the same one. Empty when there is none. Never use a password: an impostor can test guesses at a weak value.

### ServerPublicKey

```csharp
public ReadOnlyMemory<byte> ServerPublicKey { get; init; }
```

The server's [`NetworkServerKey.PublicKey`](/reference/smoke-networking/networkserverkey/). The connection then fails unless the server holds the private key. Empty to accept whoever answers.
