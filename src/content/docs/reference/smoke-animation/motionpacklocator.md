---
title: "MotionPackLocator"
description: "Public class in Smoke.Animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/MotionPackLocator.cs)

```csharp
public static class MotionPackLocator
```

## Fields

### CookedExtension

```csharp
public const string CookedExtension = ".smanim"
```

Extension of the cooked animation pack a shipped build carries in place of the GLB.

## Methods

### FindRelative(string)

```csharp
public static string? FindRelative(string relativePath)
```

Finds `relativePath` (or its cooked `.smanim`, preferred) by walking up from the executable directory, or null.

### FindPackFile(string)

```csharp
public static string? FindPackFile(string sourcePath)
```

Resolves a source pack path, preferring its cooked sibling.
