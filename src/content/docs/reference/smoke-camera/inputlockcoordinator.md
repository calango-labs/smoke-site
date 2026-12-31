---
title: "InputLockCoordinator"
description: "Reference-counted input lock coordinator so cinematic release never unlocks another owner's input lock."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

Reference-counted input lock coordinator so cinematic release never unlocks another owner's input lock.

```csharp
public sealed class InputLockCoordinator
```

## Constructors

```csharp
public InputLockCoordinator()
```

## Properties

```csharp
public bool IsInputLocked { get; }
public int ActiveLockCount { get; }
```

## Methods

```csharp
public bool AcquireLock(int ownerId)
public bool ReleaseLock(int ownerId)
public bool HasLock(int ownerId)
```
