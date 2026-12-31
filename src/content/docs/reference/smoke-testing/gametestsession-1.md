---
title: "GameTestSession<TGame>"
description: "Headless simulation session for driving a real Game without a native window, GPU, physical audio output, or wall-clock waiting."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Testing`](/reference/smoke-testing/), assembly `Smoke.Testing`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Testing/GameTestSession.cs)

Headless simulation session for driving a real [`Game`](/reference/smoke/game/) without a native window, GPU, physical audio output, or wall-clock waiting.

```csharp
public sealed class GameTestSession<TGame> : IAsyncDisposable where TGame : Game
```

## Properties

```csharp
public TGame Game { get; }
public ApplicationWindow Window { get; }
public SimulationClock Clock { get; }
public KeyboardState Keyboard { get; }
public GamepadState Gamepad { get; }
public ulong FrameIndex { get; }
public ulong SimulationStep { get; }
public bool IsSceneSealed { get; }
public bool IsCloseRequested { get; }
public bool IsDisposed { get; }
public double TotalRequestedSeconds { get; }
public double TotalSimulatedSeconds { get; }
public double TotalDiscardedSeconds { get; }
public SimulationReportStatus Status { get; }
public SimulationIssue? FirstDivergence { get; }
public IReadOnlyList<SimulationIssue> Issues { get; }
public Exception? LastEvidenceExportError { get; }
public IReadOnlyList<SimulationCommandRecord> CommandHistory { get; }
```

## Methods

### InjectInput(in InputEvent)

```csharp
public bool InjectInput(in InputEvent input)
```

Dispatches a portable [`InputEvent`](/reference/smoke-platform/inputevent/) through the real [`KeyboardState`](/reference/smoke-platform/keyboardstate/), [`GamepadState`](/reference/smoke-platform/gamepadstate/), and [`GameWindow.ProcessInput`](/reference/smoke/gamewindow/) path.

### AdvanceBy(double, double?, bool, Action&lt;GameTestObservation&lt;TGame>>?, CancellationToken)

```csharp
public SimulationAdvanceResult AdvanceBy(double durationSeconds, double? frameDeltaSeconds = null, bool pauseSimulation = false, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
```

Advances by `durationSeconds`, subdividing into frames that respect the host clock's lossless per-frame ceiling and processing any fractional remainder in the final frame.

### RunUntil(string, Func&lt;TGame, bool>, double, int, SimulationProgressRule&lt;TGame>, int?, double?, bool, string?, Action&lt;GameTestObservation&lt;TGame>>?, CancellationToken)

```csharp
public SimulationAdvanceResult RunUntil(string conditionName, Func<TGame, bool> predicate, double frameDeltaSeconds, int maxFrames, SimulationProgressRule<TGame> progress, int? maxSimulationSteps = null, double? maxSimulatedSeconds = null, bool pauseSimulation = false, string? entityId = null, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
```

Advances until `predicate` succeeds, failing early with [`SimulationWaitFailureKind.NoProgress`](/reference/smoke-testing/simulationwaitfailurekind/) if the caller-supplied `progress` metric stalls before the simulation budget expires.

### RunUntil&lt;TValue>(string, Func&lt;TGame, TValue>, Func&lt;TValue, bool>, double, int, SimulationProgressRule&lt;TGame>, int?, double?, bool, string?, Action&lt;GameTestObservation&lt;TGame>>?, CancellationToken)

```csharp
public SimulationAdvanceResult RunUntil<TValue>(string conditionName, Func<TGame, TValue> selector, Func<TValue, bool> predicate, double frameDeltaSeconds, int maxFrames, SimulationProgressRule<TGame> progress, int? maxSimulationSteps = null, double? maxSimulatedSeconds = null, bool pauseSimulation = false, string? entityId = null, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
```

Advances until `predicate` succeeds on `selector`, distinguishing lack of progress ([`SimulationWaitFailureKind.NoProgress`](/reference/smoke-testing/simulationwaitfailurekind/)), non-finite progress ([`SimulationWaitFailureKind.InvalidProgress`](/reference/smoke-testing/simulationwaitfailurekind/)), and budget exhaustion ([`SimulationWaitFailureKind.Timeout`](/reference/smoke-testing/simulationwaitfailurekind/)).

### Checkpoint(string, Action&lt;GameTestObservation&lt;TGame>>, string?)

```csharp
public void Checkpoint(string checkpointName, Action<GameTestObservation<TGame>> assertAndObserve, string? entityId = null)
```

Runs an observation and assertion block using the test runner's existing assertions while capturing the first divergent expectation for `simulation.json`.

### Expect&lt;TValue>(string, Func&lt;TGame, TValue>, Action&lt;TValue>, string?)

```csharp
public TValue Expect<TValue>(string expectationName, Func<TGame, TValue> selector, Action<TValue> assert, string? entityId = null)
```

Evaluates a typed selector and runs an existing assertion delegate, recording the first divergent expectation if it fails.

### TryExportReportAsync(string, string, string, CancellationToken)

```csharp
public Task<(bool Succeeded, string? Path, Exception? Error)> TryExportReportAsync(string runDirectory, string scenario, string checkpoint, CancellationToken cancellationToken = default)
```

Exports `simulation.json` without throwing I/O errors so failure-path evidence saving never masks the original exception.

Signatures without a description:

```csharp
public static ValueTask<GameTestSession<TGame>> CreateAsync(Func<TGame> gameFactory, GameTestSessionOptions? options = null, CancellationToken cancellationToken = default)
public static ValueTask<GameTestSession<TGame>> CreateAsync(Func<TGame> gameFactory, Action<GameOptions> configureGame, CancellationToken cancellationToken = default)
public static ValueTask<GameTestSession<TGame>> CreateAsync(Func<CancellationToken, ValueTask<TGame>> gameFactory, Action<GameOptions> configureGame, CancellationToken cancellationToken = default)
public static ValueTask<GameTestSession<TGame>> CreateAsync(Func<CancellationToken, ValueTask<TGame>> gameFactory, GameTestSessionOptions? options = null, CancellationToken cancellationToken = default)
public TValue Read<TValue>(Func<TGame, TValue> selector)
public void SetMovement(Vector3 movement)
public void ClearMovement()
public void Restart()
public bool KeyDown(KeyCode key, ModifierKeys modifiers = ModifierKeys.None, bool isRepeat = false)
public bool KeyUp(KeyCode key, ModifierKeys modifiers = ModifierKeys.None)
public bool PressKey(KeyCode key, ModifierKeys modifiers = ModifierKeys.None)
public void GamepadConnect(int controllerIndex = 0)
public void GamepadDisconnect(int controllerIndex = 0)
public void GamepadButtonDown(GamepadButton button, bool isRepeat = false)
public void GamepadButtonUp(GamepadButton button)
public void PressGamepadButton(GamepadButton button)
public void SetGamepadAxis(GamepadAxis axis, float value)
public void ClearInput()
public void ResizeWindow(int width, int height)
public void CloseWindow()
public void SetWindowFocus(bool focused)
public SimulationAdvanceResult StepFrame(double deltaSeconds, bool pauseSimulation = false, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
public SimulationAdvanceResult StepFrame(double deltaSeconds, Vector3 movement, bool pauseSimulation = false, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
public SimulationAdvanceResult StepFrames(int frameCount, double frameDeltaSeconds, bool pauseSimulation = false, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
public SimulationAdvanceResult RunUntil(string conditionName, Func<TGame, bool> predicate, double frameDeltaSeconds, int maxFrames, double? maxSimulatedSeconds = null, bool pauseSimulation = false, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
public SimulationAdvanceResult RunUntil<TValue>(string conditionName, Func<TGame, TValue> selector, Func<TValue, bool> predicate, double frameDeltaSeconds, int maxFrames, double? maxSimulatedSeconds = null, bool pauseSimulation = false, Action<GameTestObservation<TGame>>? onCompleted = null, CancellationToken cancellationToken = default)
public void RecordIssue(SimulationIssue issue, SimulationReportStatus? statusOverride = null)
public SimulationReport BuildReport(string scenario, string checkpoint)
public Task<string> ExportReportAsync(string runDirectory, string scenario, string checkpoint, CancellationToken cancellationToken = default)
public ValueTask DisposeAsync()
```

## Related types

[`ApplicationWindow`](/reference/smoke/applicationwindow/), [`SimulationClock`](/reference/smoke-core/simulationclock/), [`GameOptions`](/reference/smoke/gameoptions/), [`GamepadAxis`](/reference/smoke-platform/gamepadaxis/), [`GamepadButton`](/reference/smoke-platform/gamepadbutton/), [`GamepadState`](/reference/smoke-platform/gamepadstate/), [`InputEvent`](/reference/smoke-platform/inputevent/), [`KeyCode`](/reference/smoke-platform/keycode/), [`KeyboardState`](/reference/smoke-platform/keyboardstate/), [`ModifierKeys`](/reference/smoke-platform/modifierkeys/), [`GameTestSessionOptions`](/reference/smoke-testing/gametestsessionoptions/), [`SimulationAdvanceResult`](/reference/smoke-testing/simulationadvanceresult/), [`SimulationCommandRecord`](/reference/smoke-testing/simulationcommandrecord/), [`SimulationIssue`](/reference/smoke-testing/simulationissue/), [`SimulationReport`](/reference/smoke-testing/simulationreport/), [`SimulationReportStatus`](/reference/smoke-testing/simulationreportstatus/)
