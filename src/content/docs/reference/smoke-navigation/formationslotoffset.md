---
title: "FormationSlotOffset"
description: "Relative formation slot offset in the reference frame (+X right, +Y up, +Z forward)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/GroupFormationCoordinator.cs)

Relative formation slot offset in the reference frame (+X right, +Y up, +Z forward).

```csharp
public readonly struct FormationSlotOffset : IEquatable<FormationSlotOffset>
```

## Constructors

### FormationSlotOffset(Vector3, bool, int)

```csharp
public FormationSlotOffset(Vector3 LocalOffset, bool IsExclusive = true, int Priority = 0)
```

Relative formation slot offset in the reference frame (+X right, +Y up, +Z forward).

## Properties

```csharp
public Vector3 LocalOffset { get; init; }
public bool IsExclusive { get; init; }
public int Priority { get; init; }
```

## Operators

```csharp
public static bool operator !=(FormationSlotOffset left, FormationSlotOffset right)
public static bool operator ==(FormationSlotOffset left, FormationSlotOffset right)
```
