---
title: "Game"
description: "Optional fixed-step game entry point."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke`](/reference/smoke/), assembly `Smoke`, [source](/source/src/Smoke/Game.cs)

Optional fixed-step game entry point. The window owns one game and its host.

```csharp
public abstract class Game : GameSubsystem, IDisposable, IAsyncDisposable
```

## Constructors

```csharp
protected Game()
```

## Properties

### Window

```csharp
protected ApplicationWindow Window { get; }
```

The window that runs this game. Unavailable in the constructor: reading it before the game is attached throws.

### GraphicsQuality

```csharp
public GraphicsQualitySettings GraphicsQuality { get; }
```

The effective settings last applied to the renderer, after locks. Change them with [`Game.SetGraphicsQuality`](/reference/smoke/game/).

### GraphicsProfile

```csharp
public GraphicsQualityProfile GraphicsProfile { get; }
```

Presets, locks and mappers used to resolve quality changes. A running game holds its own copy of [`GraphicsOptions.Profile`](/reference/smoke/graphicsoptions/).

### Scene

```csharp
protected GameScene Scene { get; }
```

The scene drawn automatically each frame. Add entities during [`Game.Load`](/reference/smoke/game/). It is sealed when loading ends.

### Camera

```csharp
protected FollowCameraController Camera { get; }
```

The default camera, submitted through [`Game.GetViewCamera`](/reference/smoke/game/) each frame before [`Game.Draw`](/reference/smoke/game/).

### Movement

```csharp
protected Vector3 Movement { get; }
```

Movement held on the keyboard, with a length of at most 1. X is D minus A, Y is E minus Q, and Z is S minus W, so W points to -Z.

### InterpolationAlpha

```csharp
protected float InterpolationAlpha { get; }
```

Progress of the drawn frame from the last fixed step to the next, from 0 to 1. Read it in [`Game.Draw`](/reference/smoke/game/).

[`Game.Scene`](/reference/smoke/game/) and the view camera are already blended with it. It is 1 while the simulation is paused, which draws the current state.

## Methods

### RunAsync&lt;T>(Action&lt;GameOptions>?, CancellationToken)

```csharp
public static Task RunAsync<T>(Action<GameOptions>? configure = null, CancellationToken cancellationToken = default) where T : Game, new()
```

Creates the game, opens its window and runs until the window closes.

- `configure`: Sets options before the window is created. Later changes to the options have no effect.
- `cancellationToken`: Ends the game and cancels the returned task.
- Throws `PlatformNotSupportedException`: The platform is neither Windows nor macOS.

Call it from the main thread, which owns the window and renderer until the game ends. Supports Windows and macOS. To run game logic without a window, use [`GameWindow`](/reference/smoke/gamewindow/) and its Step method.

### RunAsync&lt;T>(CancellationToken)

```csharp
public static Task RunAsync<T>(CancellationToken cancellationToken) where T : Game, new()
```

Runs the game with default options until the window closes or `cancellationToken` is canceled.

### RunAsync(Func&lt;Game>, Action&lt;GameOptions>?, CancellationToken)

```csharp
public static Task RunAsync(Func<Game> createGame, Action<GameOptions>? configure = null, CancellationToken cancellationToken = default)
```

Creates the game with `createGame`, opens its window and runs until the window closes.

- `createGame`: Returns a new game. Runs once on the calling thread, before the window opens. Load resources in [`Game.Load`](/reference/smoke/game/), not here.
- `configure`: Sets options before the game is created. Later changes to the options have no effect.
- `cancellationToken`: Ends the game and cancels the returned task.

Use it to pass launch options to the game's constructor. The threading rules of [`Game.RunAsync`](/reference/smoke/game/) apply.

### Configure(GameHostBuilder)

```csharp
protected virtual void Configure(GameHostBuilder host)
```

Override to add subsystems, modules and services to the host that runs this game, such as weather, physics or audio cues. Runs once, before [`Game.Load`](/reference/smoke/game/), on the thread that creates the game's window.

The game is registered first. Subsystems with the same [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/) load and update after it. Register disposable services with [`GameHostBuilder.UseOwned`](/reference/smoke-hosting/gamehostbuilder/) to have the host release them.

### Load()

```csharp
protected virtual void Load()
```

Override to create entities and load resources. Runs once, before the first [`Game.Update`](/reference/smoke/game/).

[`Game.RunAsync`](/reference/smoke/game/) calls it on a worker thread while the window shows a loading screen. Do not call the renderer here. Use [`Game.ConfigureRenderer`](/reference/smoke/game/) instead. [`Game.Restart`](/reference/smoke/game/) is not called afterwards, so call it from here to share the initial setup.

### LoadAsync(CancellationToken)

```csharp
protected virtual ValueTask LoadAsync(CancellationToken cancellationToken)
```

Asynchronous alternative to [`Game.Load`](/reference/smoke/game/), with the same threading rules. The default implementation calls Load.

- `cancellationToken`: Canceled when the window closes during loading.

### HandleInput(in InputEvent)

```csharp
protected virtual bool HandleInput(in InputEvent input)
```

Return true to consume a window event before default restart and exit shortcuts. Called once per event on the window thread. Held movement keys are polled separately.

To read actions in [`Game.Update`](/reference/smoke/game/), pass the event to [`InputActionMap.Process`](/reference/smoke-platform/inputactionmap-1/) here and call [`InputActionMap.EndStep`](/reference/smoke-platform/inputactionmap-1/) at the end of Update. Each press then reaches exactly one step at any frame rate.

### Update(float)

```csharp
protected abstract void Update(float deltaTime)
```

Advances the game by one fixed step. It can run zero or several times per rendered frame, and does not run while paused or minimized.

- `deltaTime`: The constant step duration in seconds, 1/60 by default. It is not the frame time.

### Restart()

```csharp
protected virtual void Restart()
```

Override to return the game to its initial state. Called when R is pressed, unless [`Game.HandleInput`](/reference/smoke/game/) consumes the key. Entities stay in the scene, so reset their positions and visibility here.

### Unload()

```csharp
protected virtual void Unload()
```

Override to release resources when the game ends. It also runs when loading fails, so some fields may still be unset.

### UnloadAsync(CancellationToken)

```csharp
protected virtual ValueTask UnloadAsync(CancellationToken cancellationToken)
```

Asynchronous alternative to [`Game.Unload`](/reference/smoke/game/). The default implementation calls Unload.

- `cancellationToken`: Not canceled during normal shutdown.

### ConfigureRenderer(IViewportRenderer)

```csharp
protected virtual void ConfigureRenderer(IViewportRenderer renderer)
```

Override to set up lighting, atmosphere and other renderer state. Runs once on the renderer thread, after [`Game.Load`](/reference/smoke/game/) and the initial graphics quality, and before the scene is uploaded.

### Draw(IViewportRenderer)

```csharp
protected virtual void Draw(IViewportRenderer renderer)
```

Override to submit per-frame rendering such as overlays or a custom camera. Runs once per rendered frame on the renderer thread, after the frame's updates and after [`Game.Scene`](/reference/smoke/game/) and [`Game.GetViewCamera`](/reference/smoke/game/) are submitted. Change game state in [`Game.Update`](/reference/smoke/game/).

The scene is drawn between the last two steps. Blend other moving things with [`Game.InterpolationAlpha`](/reference/smoke/game/) to keep them aligned with it.

### GetViewCamera()

```csharp
public virtual Camera3D GetViewCamera()
```

The camera submitted each frame, also for tools and tests to read. Override to use another camera than [`Game.Camera`](/reference/smoke/game/).

Read it without advancing camera state: update the camera in [`Game.Update`](/reference/smoke/game/). A camera set in [`Game.Draw`](/reference/smoke/game/) with [`ISceneRenderQueue.SetCamera`](/reference/smoke-graphics-abstractions/iscenerenderqueue/) replaces the submitted one and is not reported here. The submitted camera blends changes made in [`Game.Update`](/reference/smoke/game/) across the step. Changes made elsewhere, such as in [`Game.HandleInput`](/reference/smoke/game/), show at once. Call [`Game.CutView`](/reference/smoke/game/) when the view jumps.

### CutView()

```csharp
protected void CutView()
```

Shows the next view at once instead of blending to it. Call it in [`Game.Update`](/reference/smoke/game/) when the camera jumps, such as on a teleport or a change of camera. [`Entity.ResetMotion`](/reference/smoke-hosting/entity/) does the same for an entity.

### OnInitialize()

```csharp
protected override sealed void OnInitialize()
```

Override to resolve services and acquire resources. Runs once, in [`GameSubsystem.ExecutionOrder`](/reference/smoke-hosting/gamesubsystem/).

### OnInitializeAsync(CancellationToken)

```csharp
protected override sealed ValueTask OnInitializeAsync(CancellationToken cancellationToken)
```

Used instead of [`GameSubsystem.OnInitialize`](/reference/smoke-hosting/gamesubsystem/) when the host initializes asynchronously. The default implementation calls OnInitialize.

### OnShutdown()

```csharp
protected override sealed void OnShutdown()
```

Override to release resources. Runs once, in reverse initialization order, and also after a failed [`GameSubsystem.OnInitialize`](/reference/smoke-hosting/gamesubsystem/).

### OnShutdownAsync(CancellationToken)

```csharp
protected override sealed ValueTask OnShutdownAsync(CancellationToken cancellationToken)
```

Used instead of [`GameSubsystem.OnShutdown`](/reference/smoke-hosting/gamesubsystem/) when the host is disposed asynchronously. The default implementation calls OnShutdown.

### OnFixedUpdate(in FixedStepContext)

```csharp
protected override sealed void OnFixedUpdate(in FixedStepContext step)
```

Override for deterministic simulation. Runs zero or more times per frame with a constant step, and not while paused.

### SetGraphicsQuality(GraphicsQualityLevel)

```csharp
public void SetGraphicsQuality(GraphicsQualityLevel preset)
```

Queues a graphics quality preset to be applied on the renderer thread before the next draw.

### SetGraphicsQuality(GraphicsQualitySettings)

```csharp
public void SetGraphicsQuality(GraphicsQualitySettings settings)
```

Queues explicit graphics quality settings to be resolved and applied on the renderer thread before the next draw.

## Inherited members

- From [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/): `OnRegisterServices`, `OnUpdate`, `OnLateUpdate`, `Dispose`, `DisposeAsync`, `ExecutionOrder`, `IsEnabled`, `Context`, `Services`, `Events`, `Clock`

## Related types

[`ApplicationWindow`](/reference/smoke/applicationwindow/), [`FollowCameraController`](/reference/smoke-camera/followcameracontroller/), [`GameOptions`](/reference/smoke/gameoptions/), [`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/), [`GraphicsQualityProfile`](/reference/smoke-graphics-abstractions/graphicsqualityprofile/), [`GraphicsQualitySettings`](/reference/smoke-graphics-abstractions/graphicsqualitysettings/), [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`FixedStepContext`](/reference/smoke-hosting/fixedstepcontext/), [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/), [`GameScene`](/reference/smoke-hosting/gamescene/), [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/), [`Camera3D`](/reference/smoke-mathematics/camera3d/), [`InputEvent`](/reference/smoke-platform/inputevent/)
