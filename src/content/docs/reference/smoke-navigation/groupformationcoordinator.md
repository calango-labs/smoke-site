---
title: "GroupFormationCoordinator"
description: "Opt-in, allocation-conscious 3D group formation coordinator that assigns stable, exclusive relative targets around a moving reference frame, handles member entry/exit and blocked/narrow-corridor slots, caches per-step slot reachability queries under a work budget, and integrates with LocalAvoidanceS"
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/GroupFormationCoordinator.cs)

Opt-in, allocation-conscious 3D group formation coordinator that assigns stable, exclusive relative targets around a moving reference frame, handles member entry/exit and blocked/narrow-corridor slots, caches per-step slot reachability queries under a work budget, and integrates with [`LocalAvoidanceSolver`](/reference/smoke-navigation/localavoidancesolver/). Owned by a single simulation thread.

```csharp
public sealed class GroupFormationCoordinator
```

## Constructors

```csharp
public GroupFormationCoordinator(ReadOnlySpan<FormationSlotOffset> slots)
```

## Properties

### LastStepQueryCount

```csharp
public int LastStepQueryCount { get; }
```

Number of reachability queries issued during the most recent [`GroupFormationCoordinator.UpdateAssignments`](/reference/smoke-navigation/groupformationcoordinator/) call.

### TotalQueryCount

```csharp
public long TotalQueryCount { get; }
```

Cumulative reachability queries issued across all updates.

Signatures without a description:

```csharp
public int MemberCount { get; }
public int SlotCount { get; }
public Vector3 ReferencePosition { get; }
public Vector3 ReferenceForward { get; }
```

## Methods

### UpdateAssignments(TryResolveFormationTarget?, Func&lt;GroupMemberId, int, Vector3, float>?, int)

```csharp
public void UpdateAssignments(TryResolveFormationTarget? tryResolveTarget = null, Func<GroupMemberId, int, Vector3, float>? scoreSlot = null, int maxQueriesPerStep = 2147483647)
```

Updates relative slot targets for all members while preserving stable assignments, enforcing slot exclusivity, handling blocked/unreachable slots, and bounding reachability queries per step.

### ComputeSteeredVelocities(in AvoidanceSettings, Span&lt;Vector3>, float)

```csharp
public int ComputeSteeredVelocities(in AvoidanceSettings avoidanceSettings, Span<Vector3> outVelocities, float arrivalRadius = 0.25)
```

Computes local-avoidance-steered velocities for all group members toward their assigned targets reusing a single pre-allocated [`AvoidanceAgent`](/reference/smoke-navigation/avoidanceagent/) buffer (zero steady-state allocations).

Signatures without a description:

```csharp
public void SetReference(Vector3 position, Vector3 forward)
public void SetSlots(ReadOnlySpan<FormationSlotOffset> slots)
public bool AddMember(GroupMemberId id, Vector3 initialPosition, float radius = 0.4, float maxSpeed = 4)
public bool RemoveMember(GroupMemberId id)
public bool UpdateMemberKinematics(GroupMemberId id, Vector3 position, Vector3 velocity)
public bool TryGetAssignment(GroupMemberId id, out GroupSlotAssignment assignment)
public int CopyAssignments(Span<GroupSlotAssignment> destination)
```

## Related types

[`AvoidanceSettings`](/reference/smoke-navigation/avoidancesettings/), [`FormationSlotOffset`](/reference/smoke-navigation/formationslotoffset/), [`GroupMemberId`](/reference/smoke-navigation/groupmemberid/), [`GroupSlotAssignment`](/reference/smoke-navigation/groupslotassignment/), [`TryResolveFormationTarget`](/reference/smoke-navigation/tryresolveformationtarget/)
