---
title: "ApplicationWindow"
description: "High-level facade over the application window."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke/ApplicationWindow.cs)

High-level facade over the application window. Cached dimensions avoid native queries per frame and mutating operations enforce creating-thread affinity while attached to a platform window.

```csharp
public sealed class ApplicationWindow
```

## Properties

### Title

```csharp
public string Title { get; set; }
```

The window title. Cannot be empty. Set it from the thread that created the window. A title set during loading is applied when loading ends.

### Width

```csharp
public int Width { get; }
```

Current logical window width in window units/points (cached).

### Height

```csharp
public int Height { get; }
```

Current logical window height in window units/points (cached).

### RequestedWidth

```csharp
public int RequestedWidth { get; }
```

Most recently requested logical window width.

### RequestedHeight

```csharp
public int RequestedHeight { get; }
```

Most recently requested logical window height.

### FramebufferWidth

```csharp
public int FramebufferWidth { get; }
```

Current drawable framebuffer width in physical pixels (cached).

### FramebufferHeight

```csharp
public int FramebufferHeight { get; }
```

Current drawable framebuffer height in physical pixels (cached).

### IsResizable

```csharp
public bool IsResizable { get; }
```

Whether the user can resize the window. Set through [`WindowOptions.Resizable`](/reference/smoke/windowoptions/).

### IsCloseRequested

```csharp
public bool IsCloseRequested { get; }
```

Whether [`ApplicationWindow.Close`](/reference/smoke/applicationwindow/) has been called.

## Methods

### Resize(int, int)

```csharp
public void Resize(int width, int height)
```

Requests a new logical window size. Enforces thread affinity while attached.

### Close()

```csharp
public void Close()
```

Requests an orderly shutdown of the application window.
