---
title: "NavigationInspectionProvider"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class NavigationInspectionProvider
```

## Methods

```csharp
public static NavigationSubsystemInspection Unavailable(string reason)
public static NavigationRouteInspection QueryRoute(string id, NavMeshQuery? query, Vector3 origin, Vector3 target, float projectionTolerance = 1, NavMeshFilterConfig? filter = null, int maxWaypoints = 256)
```

## Related types

[`NavigationRouteInspection`](/reference/smoke-inspection/navigationrouteinspection/), [`NavigationSubsystemInspection`](/reference/smoke-inspection/navigationsubsysteminspection/), [`NavMeshFilterConfig`](/reference/smoke-navigation/navmeshfilterconfig/), [`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/)
