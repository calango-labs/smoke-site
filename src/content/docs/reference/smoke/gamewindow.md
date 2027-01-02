---
title: "GameWindow"
description: "Adapts a game to the runtime."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](/source/src/Smoke/GameWindow.cs)

Adapts a game to the runtime. Step can also drive a simulation without a window.

```csharp
public class GameWindow : IRuntimeApplication<IViewportRenderer>, IDisposable, IAsyncDisposable
```

## Constructors

### GameWindow(Game, GameOptions?)

```csharp
public GameWindow(Game game, GameOptions? options = null)
```

Calls Load synchronously. For LoadAsync and UnloadAsync, use CreateAsync and await using.

### GameWindow(Game, GameOptions, bool)

```csharp
protected GameWindow(Game game, GameOptions options, bool deferLoad)
```

Defers loading to the runtime's cancellable PrepareAsync when requested by a derived window.

## Properties

### MeasureFrameAllocations

```csharp
public virtual bool MeasureFrameAllocations { get; }
```

Sample managed allocations on the window thread during update and render.

Signatures without a description:

```csharp
public ApplicationWindow Window { get; }
```

## Methods

### OnWindowCreated(IApplicationWindow)

```csharp
public virtual void OnWindowCreated(IApplicationWindow window)
```

Optional hook called on the window thread immediately after the platform window is created.

### PrepareAsync(Action&lt;float>, CancellationToken)

```csharp
public virtual ValueTask PrepareAsync(Action<float> reportProgress, CancellationToken cancellationToken)
```

Optional asynchronous preparation invoked on a worker thread while the window remains responsive and renders loading frames. Implementations must not call renderer methods off the window thread.

### UpdateInput(KeyboardState, GamepadState)

```csharp
public virtual void UpdateInput(KeyboardState keyboard, GamepadState gamepad)
```

Receives the synchronized per-frame keyboard and gamepad snapshots prior to [`IRuntimeApplication.Update`](/reference/smoke-runtime/iruntimeapplication-1/).

### Update(IViewportRenderer, bool)

```csharp
public virtual void Update(IViewportRenderer renderer, bool drawable)
```

Updates application state. The drawable is unavailable while the window is minimized.

### Update(IViewportRenderer, uint, uint)

```csharp
public virtual void Update(IViewportRenderer renderer, uint drawableWidth, uint drawableHeight)
```

Updates application state with the drawable size in pixels for screen-space layout.

### OnPresented(IApplicationWindow, IViewportRenderer, RuntimeFrameTiming)

```csharp
public virtual bool OnPresented(IApplicationWindow window, IViewportRenderer renderer, RuntimeFrameTiming timing)
```

Runs after a successful present. Returns false to end the loop.

### OnShutdown(IViewportRenderer)

```csharp
public virtual void OnShutdown(IViewportRenderer renderer)
```

Optional hook called before the renderer and window are disposed.

### OnWindowDisposing()

```csharp
public virtual void OnWindowDisposing()
```

Optional hook called on the window thread immediately before the platform window is disposed.

Signatures without a description:

```csharp
public static ValueTask<GameWindow> CreateAsync(Game game, GameOptions? options = null, CancellationToken cancellationToken = default)
public virtual void Initialize(IViewportRenderer renderer)
public bool ProcessInput(IViewportRenderer renderer, in InputEvent input)
public void Restart()
public void Step(double elapsedSeconds, Vector3 movement)
public void Dispose()
public ValueTask DisposeAsync()
```

## Related types

[`ApplicationWindow`](/reference/smoke/applicationwindow/), [`Game`](/reference/smoke/game/), [`GameOptions`](/reference/smoke/gameoptions/), [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`GamepadState`](/reference/smoke-platform/gamepadstate/), [`IApplicationWindow`](/reference/smoke-platform/iapplicationwindow/), [`InputEvent`](/reference/smoke-platform/inputevent/), [`KeyboardState`](/reference/smoke-platform/keyboardstate/), [`IRuntimeApplication`](/reference/smoke-runtime/iruntimeapplication/), [`RuntimeFrameTiming`](/reference/smoke-runtime/runtimeframetiming/)
