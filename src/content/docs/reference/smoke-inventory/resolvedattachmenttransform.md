---
title: "ResolvedAttachmentTransform"
description: "Resolved 3D world transform for one installed equipment part."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inventory`](/reference/smoke-inventory/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Inventory/ModularEquipment.cs)

Resolved 3D world transform for one installed equipment part.

```csharp
public readonly struct ResolvedAttachmentTransform : IEquatable<ResolvedAttachmentTransform>
```

## Constructors

### ResolvedAttachmentTransform(string, string, string?, Matrix4x4)

```csharp
public ResolvedAttachmentTransform(string SlotId, string PartId, string? SocketName, Matrix4x4 WorldMatrix)
```

Resolved 3D world transform for one installed equipment part.

## Properties

```csharp
public string SlotId { get; init; }
public string PartId { get; init; }
public string? SocketName { get; init; }
public Matrix4x4 WorldMatrix { get; init; }
```

## Operators

```csharp
public static bool operator !=(ResolvedAttachmentTransform left, ResolvedAttachmentTransform right)
public static bool operator ==(ResolvedAttachmentTransform left, ResolvedAttachmentTransform right)
```
