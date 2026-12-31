---
title: "IBinaryCodec<T>"
description: "AOT-friendly binary serializer for caller-defined keys and payloads in portable persistence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Persistence/BinaryCodec.cs)

AOT-friendly binary serializer for caller-defined keys and payloads in portable persistence.

```csharp
public interface IBinaryCodec<T>
```

## Methods

```csharp
void Write(BinaryWriter writer, T value)
T Read(BinaryReader reader)
```
