---
title: "IRuntimeApplication<TViewport>"
description: "Graphics-API-agnostic application callbacks."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/SmokeRuntime.cs)

Graphics-API-agnostic application callbacks. Preparation runs off the window and renderer thread.

```csharp
public interface IRuntimeApplication<in TViewport> where TViewport : IViewportRenderer
```

## Properties

### MeasureFrameAllocations

```csharp
bool MeasureFrameAllocations { get; }
```

Sample managed allocations on the window thread during update and render.

## Methods

### OnWindowCreated(IApplicationWindow)

```csharp
void OnWindowCreated(IApplicationWindow window)
```

Optional hook called on the window thread immediately after the platform window is created.

### Prepare(Action&lt;float>)

```csharp
void Prepare(Action<float> reportProgress)
```

Optional CPU-only preparation executed on a background thread while the window is already visible and rendering the loading screen. Implementations must not call renderer methods here; use [`IRuntimeApplication.Initialize`](/reference/smoke-runtime/iruntimeapplication-1/) for GPU registration.

### PrepareAsync(Action&lt;float>, CancellationToken)

```csharp
ValueTask PrepareAsync(Action<float> reportProgress, CancellationToken cancellationToken)
```

Optional asynchronous preparation invoked by [`SmokeRuntime.RunAsync`](/reference/smoke-runtime/smokeruntime/) on a worker thread while the window remains responsive and renders loading frames. Implementations must not call renderer methods off the window thread.

### ProcessInput(TViewport, in InputEvent)

```csharp
bool ProcessInput(TViewport renderer, in InputEvent input)
```

Returns false to request an orderly shutdown.

### UpdateInput(KeyboardState, GamepadState)

```csharp
void UpdateInput(KeyboardState keyboard, GamepadState gamepad)
```

Receives the synchronized per-frame keyboard and gamepad snapshots prior to [`IRuntimeApplication.Update`](/reference/smoke-runtime/iruntimeapplication-1/).

### Update(TViewport, bool)

```csharp
void Update(TViewport renderer, bool drawable)
```

Updates application state. The drawable is unavailable while the window is minimized.

### Update(TViewport, uint, uint)

```csharp
void Update(TViewport renderer, uint drawableWidth, uint drawableHeight)
```

Updates application state with the drawable size in pixels for screen-space layout.

### SynchronizeRenderResources(TViewport)

```csharp
void SynchronizeRenderResources(TViewport renderer)
```

Commits resource changes staged by Update, on the renderer thread before rendering.

### OnPresented(IApplicationWindow, TViewport, RuntimeFrameTiming)

```csharp
bool OnPresented(IApplicationWindow window, TViewport renderer, RuntimeFrameTiming timing)
```

Runs after a successful present. Returns false to end the loop.

### OnShutdown(TViewport)

```csharp
void OnShutdown(TViewport renderer)
```

Optional hook called before the renderer and window are disposed.

### OnWindowDisposing()

```csharp
void OnWindowDisposing()
```

Optional hook called on the window thread immediately before the platform window is disposed.

Signatures without a description:

```csharp
void Initialize(TViewport renderer)
```

## Related types

[`GamepadState`](/reference/smoke-platform/gamepadstate/), [`IApplicationWindow`](/reference/smoke-platform/iapplicationwindow/), [`InputEvent`](/reference/smoke-platform/inputevent/), [`KeyboardState`](/reference/smoke-platform/keyboardstate/), [`RuntimeFrameTiming`](/reference/smoke-runtime/runtimeframetiming/)
