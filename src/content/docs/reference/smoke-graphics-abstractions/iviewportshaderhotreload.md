---
title: "IViewportShaderHotReload"
description: "Optional hot-reload capability for reloading compiled SPIR-V shaders from disk at runtime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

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
