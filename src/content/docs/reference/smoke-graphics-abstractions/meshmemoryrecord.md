---
title: "MeshMemoryRecord"
description: "One unique live mesh allocation set."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportDiagnostics.cs)

One unique live mesh allocation set. Excludes pool slack, transient buffers and render targets.

```csharp
public readonly struct MeshMemoryRecord : IEquatable<MeshMemoryRecord>
```

## Constructors

### MeshMemoryRecord(string, ulong, ulong, ulong, int, MeshMemoryCategory)

```csharp
public MeshMemoryRecord(string Name, ulong GeometryBytes, ulong ImageBytes, ulong UniformBytes, int Uses, MeshMemoryCategory Category = MeshMemoryCategory.Scene)
```

One unique live mesh allocation set. Excludes pool slack, transient buffers and render targets.

## Properties

```csharp
public string Name { get; init; }
public ulong GeometryBytes { get; init; }
public ulong ImageBytes { get; init; }
public ulong UniformBytes { get; init; }
public int Uses { get; init; }
public MeshMemoryCategory Category { get; init; }
```

## Operators

```csharp
public static bool operator !=(MeshMemoryRecord left, MeshMemoryRecord right)
public static bool operator ==(MeshMemoryRecord left, MeshMemoryRecord right)
```

## Related types

[`MeshMemoryCategory`](/reference/smoke-graphics-abstractions/meshmemorycategory/)
