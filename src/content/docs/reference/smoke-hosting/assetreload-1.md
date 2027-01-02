---
title: "AssetReload<T>"
description: "A new version of a watched value, ready to replace the one in use."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/AssetReloader.cs)

A new version of a watched value, ready to replace the one in use.

```csharp
public sealed class AssetReload<T>
```

## Properties

### Path

```csharp
public string Path { get; }
```

The full path of the file whose change started the reload.

### Previous

```csharp
public T Previous { get; }
```

The value in use until now: the one given to [`AssetReloader`](/reference/smoke-hosting/assetreloader/) or the last one applied.

### Current

```csharp
public T Current { get; }
```

The new value.

### Warning

```csharp
public string? Warning { get; set; }
```

A note for [`AssetReloadReport.Warning`](/reference/smoke-hosting/assetreloadreport/), such as a part of the file that needs a restart to take effect.
