---
title: "CinematicEventCue"
description: "Gameplay/narrative event cue with deterministic priority for coincident timestamps and explicit skip policy."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Gameplay/narrative event cue with deterministic priority for coincident timestamps and explicit skip policy.

```csharp
public readonly struct CinematicEventCue : IEquatable<CinematicEventCue>
```

## Constructors

### CinematicEventCue(long, int, int, bool)

```csharp
public CinematicEventCue(long TimeMicroseconds, int EventId, int Priority = 0, bool ApplyOnSkip = true)
```

Gameplay/narrative event cue with deterministic priority for coincident timestamps and explicit skip policy.

## Properties

```csharp
public long TimeMicroseconds { get; init; }
public int EventId { get; init; }
public int Priority { get; init; }
public bool ApplyOnSkip { get; init; }
```

## Operators

```csharp
public static bool operator !=(CinematicEventCue left, CinematicEventCue right)
public static bool operator ==(CinematicEventCue left, CinematicEventCue right)
```
