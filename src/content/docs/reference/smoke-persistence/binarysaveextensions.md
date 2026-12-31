---
title: "BinarySaveExtensions"
description: "Reusable binary serialization extensions for engine math primitives and bounded collection counts."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Persistence`](/reference/smoke-persistence/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Persistence/BinarySaveExtensions.cs)

Reusable binary serialization extensions for engine math primitives and bounded collection counts.

```csharp
public static class BinarySaveExtensions
```

## Methods

```csharp
public static void WriteVector2(this BinaryWriter writer, Vector2 value)
public static Vector2 ReadVector2(this BinaryReader reader)
public static void WriteVector3(this BinaryWriter writer, Vector3 value)
public static Vector3 ReadVector3(this BinaryReader reader)
public static void WriteQuaternion(this BinaryWriter writer, Quaternion value)
public static Quaternion ReadQuaternion(this BinaryReader reader)
public static int ReadBoundedCount(this BinaryReader reader, int maxCount, string sectionLabel)
```
