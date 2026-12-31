---
title: "WindowOptions"
description: "Configuration options for the application window, validated before native resources are created."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke/GameOptions.cs)

Configuration options for the application window, validated before native resources are created.

```csharp
public sealed class WindowOptions
```

## Constructors

```csharp
public WindowOptions()
```

## Fields

### DefaultTitle

```csharp
public const string DefaultTitle = "Smoke"
```

The default value of [`WindowOptions.Title`](/reference/smoke/windowoptions/).

### DefaultWidth

```csharp
public const int DefaultWidth = 1280
```

The default value of [`WindowOptions.Width`](/reference/smoke/windowoptions/).

### DefaultHeight

```csharp
public const int DefaultHeight = 720
```

The default value of [`WindowOptions.Height`](/reference/smoke/windowoptions/).

### MinDimension

```csharp
public const int MinDimension = 1
```

The smallest accepted width or height.

### MaxDimension

```csharp
public const int MaxDimension = 16384
```

The largest accepted width or height.

## Properties

### Title

```csharp
public string Title { get; set; }
```

The initial window title. Cannot be empty.

### Width

```csharp
public int Width { get; set; }
```

The initial width in logical window units, from [`WindowOptions.MinDimension`](/reference/smoke/windowoptions/) to [`WindowOptions.MaxDimension`](/reference/smoke/windowoptions/).

### Height

```csharp
public int Height { get; set; }
```

The initial height in logical window units, from [`WindowOptions.MinDimension`](/reference/smoke/windowoptions/) to [`WindowOptions.MaxDimension`](/reference/smoke/windowoptions/).

### Resizable

```csharp
public bool Resizable { get; set; }
```

Whether the user can resize the window.

### VSync

```csharp
public bool VSync { get; set; }
```

Whether presentation waits for the display refresh.
