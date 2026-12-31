---
title: "RuntimeOptions"
description: "Options for a runtime session."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/ScriptedInput.cs)

Options for a runtime session.

```csharp
public sealed record RuntimeOptions : IEquatable<RuntimeOptions>
```

## Constructors

```csharp
public RuntimeOptions()
```

## Properties

### ShowWindow

```csharp
public bool ShowWindow { get; init; }
```

Shows the platform window. Automated readback probes can keep the presentation surface hidden.

### Resizable

```csharp
public bool Resizable { get; init; }
```

Allows the user to resize the window and maximize it.

### ScriptedInput

```csharp
public TextReader? ScriptedInput { get; init; }
```

Opt-in command source for automated validation. When set, a background thread reads one command per line and the window thread applies the commands before pumping native events. See [`RuntimeOptions.ScriptedInput`](/reference/smoke-runtime/runtimeoptions/).

### VulkanValidation

```csharp
public bool? VulkanValidation { get; init; }
```

Requests (true) or declines (false) the Vulkan validation layer. Null defers to the `SMOKE_VULKAN_VALIDATION` environment variable, then to on in Debug builds and off in Release builds.

### GraphicsMemoryBudget

```csharp
public bool GraphicsMemoryBudget { get; init; }
```

Requests graphics memory-budget diagnostics before the loading screen is rendered.

### PipelineCacheDirectory

```csharp
public string? PipelineCacheDirectory { get; init; }
```

Optional override for the Vulkan pipeline cache directory, or `"off"`/`"0"`/`"none"` to disable persistence. Null defers to `SMOKE_PIPELINE_CACHE_DIR` and then `LocalApplicationData`.

## Operators

```csharp
public static bool operator !=(RuntimeOptions? left, RuntimeOptions? right)
public static bool operator ==(RuntimeOptions? left, RuntimeOptions? right)
```
