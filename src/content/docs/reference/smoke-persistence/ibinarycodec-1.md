---
title: "IBinaryCodec<T>"
description: "AOT-friendly binary serializer for caller-defined keys and payloads in portable persistence."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/BinaryCodec.cs)

AOT-friendly binary serializer for caller-defined keys and payloads in portable persistence.

```csharp
public interface IBinaryCodec<T>
```

## Methods

```csharp
void Write(BinaryWriter writer, T value)
T Read(BinaryReader reader)
```
