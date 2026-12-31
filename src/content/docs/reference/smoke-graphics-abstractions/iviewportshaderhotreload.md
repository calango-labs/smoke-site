---
title: "IViewportShaderHotReload"
description: "Optional hot-reload capability for reloading compiled SPIR-V shaders from disk at runtime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Optional hot-reload capability for reloading compiled SPIR-V shaders from disk at runtime.

```csharp
public interface IViewportShaderHotReload
```

## Properties

### DefaultShaderDirectory

```csharp
string? DefaultShaderDirectory { get; }
```

Default disk directory containing compiled SPIR-V files during development, if present.

## Methods

### ReloadShaders(string)

```csharp
bool ReloadShaders(string shaderDirectory)
```

Reloads graphics and compute pipelines using SPIR-V files in `shaderDirectory` where present.
