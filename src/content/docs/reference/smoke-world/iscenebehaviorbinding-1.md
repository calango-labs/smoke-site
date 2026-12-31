---
title: "ISceneBehaviorBinding<TKind>"
description: "Mappings from authored names to a generated behavior kind."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/SceneBehaviorContracts.cs)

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
