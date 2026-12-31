---
title: "ISceneBehaviorBinding<TKind>"
description: "Mappings from authored names to a generated behavior kind."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SceneBehaviorContracts.cs)

Mappings from authored names to a generated behavior kind.

```csharp
public interface ISceneBehaviorBinding<TKind> where TKind : struct, Enum
```

## Properties

```csharp
TKind Kind { get; }
string Id { get; }
string[] DefaultModels { get; }
string[] DefaultNamePrefixes { get; }
```
