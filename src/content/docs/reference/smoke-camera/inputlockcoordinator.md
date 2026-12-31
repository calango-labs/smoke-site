---
title: "InputLockCoordinator"
description: "Reference-counted input lock coordinator so cinematic release never unlocks another owner's input lock."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Camera`](/reference/smoke-camera/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Camera/CinematicSequencer.cs)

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
