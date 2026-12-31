---
title: "SceneBehaviorBinding"
description: "Public class in Smoke.World."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/World/SceneBehaviorContracts.cs)

```csharp
public static class SceneBehaviorBinding
```

## Methods

```csharp
public static TKind Resolve<TKind, TBinding>(ReadOnlySpan<TBinding> bindings, string? explicitId, string? modelPath, string? entityName) where TKind : struct, Enum where TBinding : struct, ISceneBehaviorBinding<TKind>
```
