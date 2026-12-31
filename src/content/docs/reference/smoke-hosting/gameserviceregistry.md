---
title: "GameServiceRegistry"
description: "Static-slot O(1) service registry designed for Native AOT and zero-allocation hot-path lookups."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Hosting/GameServiceRegistry.cs)

Static-slot O(1) service registry designed for Native AOT and zero-allocation hot-path lookups. Supports default framework registrations ([`GameServiceRegistry.TryAdd`](/reference/smoke-hosting/gameserviceregistry/)), game/provider overrides ([`GameServiceRegistry.Register`](/reference/smoke-hosting/gameserviceregistry/)), and ordered contributor collections ([`GameServiceRegistry.AddContributor`](/reference/smoke-hosting/gameserviceregistry/)), frozen before the first simulation frame.

```csharp
public sealed class GameServiceRegistry
```

## Constructors

```csharp
public GameServiceRegistry()
```

## Properties

```csharp
public bool IsFrozen { get; }
```

## Methods

### Register&lt;TService>(TService)

```csharp
public void Register<TService>(TService instance) where TService : class
```

Registers or replaces a service implementation (provider/game override). Always takes precedence over [`GameServiceRegistry.TryAdd`](/reference/smoke-hosting/gameserviceregistry/).

### TryAdd&lt;TService>(TService)

```csharp
public bool TryAdd<TService>(TService instance) where TService : class
```

Registers a default framework service if no service of `TService` has been registered yet. Never overwrites a prior [`GameServiceRegistry.Register`](/reference/smoke-hosting/gameserviceregistry/) or [`GameServiceRegistry.TryAdd`](/reference/smoke-hosting/gameserviceregistry/).

### IsExplicitOverride&lt;TService>()

```csharp
public bool IsExplicitOverride<TService>() where TService : class
```

Returns true when `TService` was registered via [`GameServiceRegistry.Register`](/reference/smoke-hosting/gameserviceregistry/).

### AddContributor&lt;TContributor>(TContributor)

```csharp
public void AddContributor<TContributor>(TContributor instance) where TContributor : class
```

Registers an ordered contributor instance for `TContributor` without overwriting existing contributors. Contributors are baked into a contiguous span upon host initialization.

### GetContributors&lt;TContributor>()

```csharp
public ReadOnlySpan<TContributor> GetContributors<TContributor>() where TContributor : class
```

Returns all contributors registered for `TContributor` in registration order without allocating.

Signatures without a description:

```csharp
public bool Contains<TService>() where TService : class
public bool TryGet<TService>(out TService? service) where TService : class
public TService GetRequired<TService>() where TService : class
```
