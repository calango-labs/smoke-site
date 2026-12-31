---
title: "UIPresentationCache<TKey>"
description: "Tracks the key associated with the last successfully submitted UI."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UIPresentationCache.cs)

Tracks the key associated with the last successfully submitted UI.

```csharp
public struct UIPresentationCache<TKey> where TKey : struct, IEquatable<TKey>
```

## Methods

```csharp
public readonly bool Matches(in TKey key)
public void Record(TKey? key)
public void Invalidate()
```
