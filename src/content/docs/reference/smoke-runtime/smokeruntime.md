---
title: "SmokeRuntime"
description: "Owns the platform event loop and viewport renderer for a running application."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](/source/src/Smoke.Runtime/SmokeRuntime.cs)

Owns the platform event loop and viewport renderer for a running application.

```csharp
public static class SmokeRuntime
```

Windows uses a Win32 window and surface. macOS uses an SDL3 window and a Metal surface through MoltenVK.

## Methods

### Run&lt;TViewport>(string, int, int, IRuntimeApplication&lt;TViewport>, Func&lt;VulkanSurfaceTarget, TViewport>, RuntimeOptions?)

```csharp
public static ulong Run<TViewport>(string title, int width, int height, IRuntimeApplication<TViewport> application, Func<VulkanSurfaceTarget, TViewport> viewportFactory, RuntimeOptions? options = null) where TViewport : IViewportRenderer
```

Blocks until the application closes. The window, renderer and callbacks stay on the calling thread, as in [`SmokeRuntime.RunAsync`](/reference/smoke-runtime/smokeruntime/). Closing the window while the application loads cancels its preparation.

Signatures without a description:

```csharp
public static ulong Run(string title, int width, int height, IRuntimeApplication<IViewportRenderer> application, Action<string>? validationMessageHandler = null, RuntimeOptions? options = null)
public static ulong Run(string title, int width, int height, IRuntimeApplication application, Action<string>? validationMessageHandler = null, RuntimeOptions? options = null)
public static Task<ulong> RunAsync(string title, int width, int height, IRuntimeApplication<IViewportRenderer> application, Action<string>? validationMessageHandler = null, RuntimeOptions? options = null, CancellationToken cancellationToken = default)
public static Task<ulong> RunAsync(string title, int width, int height, IRuntimeApplication application, Action<string>? validationMessageHandler = null, RuntimeOptions? options = null, CancellationToken cancellationToken = default)
public static Task<ulong> RunAsync<TViewport>(string title, int width, int height, IRuntimeApplication<TViewport> application, Func<VulkanSurfaceTarget, TViewport> viewportFactory, RuntimeOptions? options = null, CancellationToken cancellationToken = default) where TViewport : IViewportRenderer
```

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`IRuntimeApplication`](/reference/smoke-runtime/iruntimeapplication/), [`RuntimeOptions`](/reference/smoke-runtime/runtimeoptions/)
