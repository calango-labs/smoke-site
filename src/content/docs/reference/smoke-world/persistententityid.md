---
title: "PersistentEntityId"
description: "Durable logical identity for an entity that survives scene detachment, region unload/reload, region transfer, and slot reuse."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/PersistentEntityRegistry.cs)

Durable logical identity for an entity that survives scene detachment, region unload/reload, region transfer, and slot reuse. Independent of visual, physics, streaming, and save formats.

```csharp
public readonly struct PersistentEntityId : IComparable<PersistentEntityId>, IEquatable<PersistentEntityId>
```

## Constructors

### PersistentEntityId(ulong)

```csharp
public PersistentEntityId(ulong Value)
```

Durable logical identity for an entity that survives scene detachment, region unload/reload, region transfer, and slot reuse. Independent of visual, physics, streaming, and save formats.

## Properties

```csharp
public ulong Value { get; init; }
public static PersistentEntityId Invalid { get; }
public bool IsValid { get; }
```

## Methods

### FromStableKey(ReadOnlySpan&lt;char>)

```csharp
public static PersistentEntityId FromStableKey(ReadOnlySpan<char> stableKey)
```

Computes a deterministic, platform-independent 64-bit [`PersistentEntityId`](/reference/smoke-world/persistententityid/) from an authored stable key (for example, a cooked semantic ID). Always returns a valid non-zero ID in the authored key space.

Signatures without a description:

```csharp
public int CompareTo(PersistentEntityId other)
```

## Operators

```csharp
public static bool operator !=(PersistentEntityId left, PersistentEntityId right)
public static bool operator ==(PersistentEntityId left, PersistentEntityId right)
```
