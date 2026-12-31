---
title: "LocalizedTextCatalog"
description: "Immutable indexed translations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Localization`](/reference/smoke-localization/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Localization/LocalizedTextCatalog.cs)

Immutable indexed translations. Games provide locale order, key order and fallback.

```csharp
public sealed class LocalizedTextCatalog
```

## Constructors

```csharp
public LocalizedTextCatalog(string?[][] tables, int fallback)
```

## Properties

```csharp
public int KeyCount { get; }
public int LocaleCount { get; }
```

## Methods

```csharp
public string Get(int key, int locale)
```
