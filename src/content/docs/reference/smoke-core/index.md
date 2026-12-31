---
title: Smoke.Core
description: "Public types in Smoke.Core: 29."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AtomicFile`](/reference/smoke-core/atomicfile/) (class): Writes and flushes a temporary sibling file before replacing the destination.
- [`ChunkedEventLog<T>`](/reference/smoke-core/chunkedeventlog-1/) (class): Read-only snapshot of an append-only event log backed by fixed-size immutable blocks.
- [`ChunkedEventLog<T>.Builder`](/reference/smoke-core/chunkedeventlog-1-builder/) (class): Mutable append-only builder whose completed blocks become immutable and shared across captures.
- [`ConsoleSmokeLogger`](/reference/smoke-core/consolesmokelogger/) (class)
- [`FileHotReloadTracker`](/reference/smoke-core/filehotreloadtracker/) (class): Debounced file-change watcher whose FileHotReloadTracker.TryConsumeChanged polling path allocates zero heap bytes.
- [`FixedStepClock`](/reference/smoke-core/fixedstepclock/) (class): Fixed-timestep accumulator clock with catch-up clamping and render interpolation alpha.
- [`IParallelJob`](/reference/smoke-core/iparalleljob/) (interface): Stateless or per-worker-indexed work item executed across a JobCoordinator.
- [`ISmokeLogger`](/reference/smoke-core/ismokelogger/) (interface): Minimal AOT-friendly logging sink for engine modules and host applications.
- [`InterpolatedPose`](/reference/smoke-core/interpolatedpose/) (struct): Position and orientation of one simulated body after its last two fixed steps, blended for presentation with SimulationFrameStep.InterpolationAlpha: Lerp for the position and Slerp for the orientation.
- [`InterpolatedPosition`](/reference/smoke-core/interpolatedposition/) (struct): Keeps the positions of one simulated body after its last two fixed steps and blends them for presentation with SimulationFrameStep.InterpolationAlpha.
- [`JobCoordinator`](/reference/smoke-core/jobcoordinator/) (class): Lightweight, zero-allocation fixed-worker thread pool shared across Engine subsystems (physics, animation pose evaluation, culling, and AI).
- [`NullSmokeLogger`](/reference/smoke-core/nullsmokelogger/) (class)
- [`RelevanceStreamer<TKey, TResource>`](/reference/smoke-core/relevancestreamer-2/) (class): Asynchronously loads and retires keyed disposable resources for a changing set of relevant keys.
- [`Scene`](/reference/smoke-core/scene/) (class): An append-only hierarchy with scene-local entity indices and editable local transforms.
- [`SceneEntity`](/reference/smoke-core/sceneentity/) (struct)
- [`ScheduledSimulationEvent<TPayload>`](/reference/smoke-core/scheduledsimulationevent-1/) (struct): Delegate-free description of a pending event suitable for inspection and persistence.
- [`SimulationClock`](/reference/smoke-core/simulationclock/) (class): Keeps frame timing active while fixed-step simulation is paused.
- [`SimulationEvent<TPayload>`](/reference/smoke-core/simulationevent-1/) (struct): Due event dispatched by SimulationEventScheduler&lt;TPayload>.
- [`SimulationEventBacklogPolicy`](/reference/smoke-core/simulationeventbacklogpolicy/) (enum): Controls how a recurring event handles multiple occurrences that became due before processing.
- [`SimulationEventId`](/reference/smoke-core/simulationeventid/) (struct): Stable identifier of a scheduled simulation event, preserved across snapshot and restore.
- [`SimulationEventProcessResult`](/reference/smoke-core/simulationeventprocessresult/) (struct): Summary returned by SimulationEventScheduler.ProcessDue.
- [`SimulationEventScheduler<TPayload>`](/reference/smoke-core/simulationeventscheduler-1/) (class): Deterministic, allocation-free (once warmed) event scheduler operating on SimulationTime.
- [`SimulationEventSchedulerSnapshot<TPayload>`](/reference/smoke-core/simulationeventschedulersnapshot-1/) (struct): Delegate-free snapshot of a SimulationEventScheduler&lt;TPayload> in canonical (DueAt, Id) order.
- [`SimulationFrameStep`](/reference/smoke-core/simulationframestep/) (struct): Frame timing slice distinguishing always-running render delta from pausable simulation delta.
- [`SimulationTime`](/reference/smoke-core/simulationtime/) (struct): Explicit integer simulation time value measured in microseconds, suitable for monotonic timelines, exact event deadlines, and drift-free long-horizon advances.
- [`SimulationTimeline`](/reference/smoke-core/simulationtimeline/) (class): Monotonic simulation timeline with explicit microsecond units, pause control, drift-free fractional second advancement, and direct fast-forward jumps decoupled from fixed-step physics loops.
- [`SimulationTimelineSnapshot`](/reference/smoke-core/simulationtimelinesnapshot/) (struct): Serializable point-in-time state of a SimulationTimeline.
- [`SmokeLogLevel`](/reference/smoke-core/smokeloglevel/) (enum)
- [`ZstandardCodecBuffer`](/reference/smoke-core/zstandardcodecbuffer/) (class): Reusable Zstandard encoder/decoder wrapper that resets native contexts across streaming calls to avoid per-chunk native context allocations.
