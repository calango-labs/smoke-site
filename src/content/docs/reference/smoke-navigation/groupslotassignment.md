---
title: "GroupSlotAssignment"
description: "Assigned world target for a group member after evaluating reachability and exclusivity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/GroupFormationCoordinator.cs)

Assigned world target for a group member after evaluating reachability and exclusivity.

```csharp
public readonly struct GroupSlotAssignment : IEquatable<GroupSlotAssignment>
```

## Constructors

### GroupSlotAssignment(GroupMemberId, int, Vector3, bool)

```csharp
public GroupSlotAssignment(GroupMemberId MemberId, int SlotIndex, Vector3 WorldTarget, bool IsReachable)
```

Assigned world target for a group member after evaluating reachability and exclusivity.

## Properties

```csharp
public GroupMemberId MemberId { get; init; }
public int SlotIndex { get; init; }
public Vector3 WorldTarget { get; init; }
public bool IsReachable { get; init; }
```

## Operators

```csharp
public static bool operator !=(GroupSlotAssignment left, GroupSlotAssignment right)
public static bool operator ==(GroupSlotAssignment left, GroupSlotAssignment right)
```

## Related types

[`GroupMemberId`](/reference/smoke-navigation/groupmemberid/)
