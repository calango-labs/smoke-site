---
title: "GameOptions"
description: "Centralized, strongly typed configuration for a Game session."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](/source/src/Smoke/GameOptions.cs)

Centralized, strongly typed configuration for a [`Game`](/reference/smoke/game/) session.

```csharp
public sealed class GameOptions
```

## Constructors

```csharp
public GameOptions()
```

## Properties

### Window

```csharp
public WindowOptions Window { get; }
```

Initial window title, size and presentation.

### Graphics

```csharp
public GraphicsOptions Graphics { get; }
```

Initial graphics quality and its limits.

## Related types

[`GraphicsOptions`](/reference/smoke/graphicsoptions/), [`WindowOptions`](/reference/smoke/windowoptions/)
