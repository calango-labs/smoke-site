---
title: "AssetReloadReport"
description: "The outcome of one reload, for a log or an on-screen message."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Hosting`](/reference/smoke-hosting/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Hosting/AssetReloader.cs)

The outcome of one reload, for a log or an on-screen message.

```csharp
public readonly struct AssetReloadReport : IEquatable<AssetReloadReport>
```

## Constructors

### AssetReloadReport(string, Exception?, string?)

```csharp
public AssetReloadReport(string Path, Exception? Error, string? Warning)
```

The outcome of one reload, for a log or an on-screen message.

- `Path`: The full path of the file that changed.
- `Error`: Why the previous value stays in use. Null after a success.
- `Warning`: What the new value does not change in the running game, if anything.

## Properties

### Path

```csharp
public string Path { get; init; }
```

The full path of the file that changed.

### Error

```csharp
public Exception? Error { get; init; }
```

Why the previous value stays in use. Null after a success.

### Warning

```csharp
public string? Warning { get; init; }
```

What the new value does not change in the running game, if anything.

### Succeeded

```csharp
public bool Succeeded { get; }
```

Whether the new value is in use.

## Methods

### ToString()

```csharp
public override string ToString()
```

One line with the path and the error or warning.

## Operators

```csharp
public static bool operator !=(AssetReloadReport left, AssetReloadReport right)
public static bool operator ==(AssetReloadReport left, AssetReloadReport right)
```
