---
title: "IGameModule"
description: "Composable unit of services and subsystems registered into a GameHostBuilder (analogous to an EF Core options extension or a Bevy Plugin)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/GameSubsystem.cs)

Composable unit of services and subsystems registered into a [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/) (analogous to an EF Core options extension or a Bevy Plugin).

```csharp
public interface IGameModule
```

## Methods

```csharp
void Configure(GameHostBuilder builder)
```

## Related types

[`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/)
