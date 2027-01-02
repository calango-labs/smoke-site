---
title: "GraphicsDeviceLostException"
description: "The graphics device stopped responding, for example after a driver reset or update."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GraphicsDeviceLostException.cs)

The graphics device stopped responding, for example after a driver reset or update. The renderer and everything uploaded to it are gone. Save what matters and run the game again to get a new device.

```csharp
public sealed class GraphicsDeviceLostException : Exception, ISerializable
```

## Constructors

### GraphicsDeviceLostException(string)

```csharp
public GraphicsDeviceLostException(string operation)
```

The graphics device stopped responding, for example after a driver reset or update. The renderer and everything uploaded to it are gone. Save what matters and run the game again to get a new device.
