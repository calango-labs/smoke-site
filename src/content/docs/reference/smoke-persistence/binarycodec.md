---
title: "BinaryCodec"
description: "Factory and built-in codecs for IBinaryCodec<T>."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/BinaryCodec.cs)

Factory and built-in codecs for [`IBinaryCodec<T>`](/reference/smoke-persistence/ibinarycodec-1/).

```csharp
public static class BinaryCodec
```

## Properties

```csharp
public static IBinaryCodec<string> String { get; }
public static IBinaryCodec<int> Int32 { get; }
public static IBinaryCodec<long> Int64 { get; }
public static IBinaryCodec<byte[]> ByteArray { get; }
```

## Methods

```csharp
public static IBinaryCodec<T> Create<T>(Action<BinaryWriter, T> write, Func<BinaryReader, T> read)
```
