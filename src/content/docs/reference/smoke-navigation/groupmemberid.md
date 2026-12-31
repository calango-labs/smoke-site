---
title: "GroupMemberId"
description: "Stable identifier for a member managed by GroupFormationCoordinator."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/GroupFormationCoordinator.cs)

Stable identifier for a member managed by [`GroupFormationCoordinator`](/reference/smoke-navigation/groupformationcoordinator/).

```csharp
public readonly struct GroupMemberId : IEquatable<GroupMemberId>
```

## Constructors

### GroupMemberId(long)

```csharp
public GroupMemberId(long Value)
```

Stable identifier for a member managed by [`GroupFormationCoordinator`](/reference/smoke-navigation/groupformationcoordinator/).

## Properties

```csharp
public long Value { get; init; }
public static GroupMemberId Invalid { get; }
public bool IsValid { get; }
```

## Operators

```csharp
public static bool operator !=(GroupMemberId left, GroupMemberId right)
public static bool operator ==(GroupMemberId left, GroupMemberId right)
```
