---
title: Smoke.Hosting
description: "Public types in Smoke.Hosting: 55."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AssetReload<T>`](/reference/smoke-hosting/assetreload-1/) (class): A new version of a watched value, ready to replace the one in use.
- [`AssetReloadReport`](/reference/smoke-hosting/assetreloadreport/) (struct): The outcome of one reload, for a log or an on-screen message.
- [`AssetReloader`](/reference/smoke-hosting/assetreloader/) (class): Development tool that loads files again when they change, while the game keeps running.
- [`AudioCueEvent`](/reference/smoke-hosting/audiocueevent/) (struct): Standard zero-allocation 3D audio cue published over GameEventBus.
- [`AudioCueHostBuilderExtensions`](/reference/smoke-hosting/audiocuehostbuilderextensions/) (class)
- [`AudioCueSubsystem`](/reference/smoke-hosting/audiocuesubsystem/) (class): Delivers fixed and variable update cues before the host clears its frame channels.
- [`BannerNoticeEvent`](/reference/smoke-hosting/bannernoticeevent/) (struct): Standard zero-allocation transient HUD banner notice published over GameEventBus.
- [`CameraImpulseEvent`](/reference/smoke-hosting/cameraimpulseevent/) (struct): Standard zero-allocation camera impulse/shake published over GameEventBus.
- [`CheckpointCoordinator`](/reference/smoke-hosting/checkpointcoordinator/) (class): Composes SaveArchiveBase and ISaveParticipant for transactional, version-validated checkpoints in memory or through SaveSession&lt;TSnapshot>.
- [`CheckpointHeader`](/reference/smoke-hosting/checkpointheader/) (struct): Header metadata captured inside a checkpoint archive.
- [`CheckpointTransitionPolicy`](/reference/smoke-hosting/checkpointtransitionpolicy/) (enum): Policy when a checkpoint capture is requested while a stage transition is in progress.
- [`ConcurrentTransitionPolicy`](/reference/smoke-hosting/concurrenttransitionpolicy/) (enum): Policy when a new transition is requested while another transition is already in progress.
- [`Entity`](/reference/smoke-hosting/entity/) (struct): A handle into one append-only scene.
- [`EntityPart`](/reference/smoke-hosting/entitypart/) (struct): Read-only geometry and entity-relative placement of one visual part belonging to an Entity.
- [`EntityPool`](/reference/smoke-hosting/entitypool/) (class): A fixed set of copies of one prototype entity, spawned and despawned at runtime without allocating.
- [`EntryPointDefinition`](/reference/smoke-hosting/entrypointdefinition/) (struct): Stable authored entry point inside a stage with world position and orientation.
- [`EquipmentInspectionController`](/reference/smoke-hosting/equipmentinspectioncontroller/) (class): Opt-in 3D equipment inspection camera and isolated preview scene controller.
- [`FeedbackEventsHostBuilderExtensions`](/reference/smoke-hosting/feedbackeventshostbuilderextensions/) (class): Builder extensions for reserving standard framework feedback channels on GameEventBus.
- [`FixedStepContext`](/reference/smoke-hosting/fixedstepcontext/) (struct): Timing slice passed to GameSubsystem.OnFixedUpdate for one deterministic simulation step.
- [`FpsMetricsSubsystem`](/reference/smoke-hosting/fpsmetricssubsystem/) (class): Tracks smoothed FPS and frame time in milliseconds as a reusable GameSubsystem.
- [`FrameStepContext`](/reference/smoke-hosting/framestepcontext/) (struct): Timing slice passed to GameSubsystem.OnUpdate and GameSubsystem.OnLateUpdate.
- [`GameContext`](/reference/smoke-hosting/gamecontext/) (class): Shared runtime context injected into every GameSubsystem attached to a GameHost.
- [`GameEventBus`](/reference/smoke-hosting/gameeventbus/) (class): Typed, zero-allocation per-frame event bus for decoupled subsystem communication.
- [`GameHost`](/reference/smoke-hosting/gamehost/) (class): Core gameplay host orchestrating services, zero-allocation events, fixed-step simulation, and ordered GameSubsystem execution.
- [`GameHostBuilder`](/reference/smoke-hosting/gamehostbuilder/) (class): Fluent builder for composing a GameHost with default framework services, game/provider overrides, ordered GameSubsystem instances, and IGameModule bundles.
- [`GameScene`](/reference/smoke-hosting/gamescene/) (class): Scene that batches entities by shared mesh for instanced rendering.
- [`GameServiceRegistry`](/reference/smoke-hosting/gameserviceregistry/) (class): Static-slot O(1) service registry designed for Native AOT and zero-allocation hot-path lookups.
- [`GameSubsystem`](/reference/smoke-hosting/gamesubsystem/) (class): Base class for modular gameplay systems managed by GameHost.
- [`HapticPulseEvent`](/reference/smoke-hosting/hapticpulseevent/) (struct): Standard zero-allocation gamepad vibration pulse published over GameEventBus.
- [`IAudioCueSink`](/reference/smoke-hosting/iaudiocuesink/) (interface): Receives gameplay audio cues without requiring a particular mixer or device.
- [`IGameModule`](/reference/smoke-hosting/igamemodule/) (interface): Composable unit of services and subsystems registered into a GameHostBuilder (analogous to an EF Core options extension or a Bevy Plugin).
- [`IPhysicsStepMode<TFrame, TState>`](/reference/smoke-hosting/iphysicsstepmode-2/) (interface): Supplies gameplay work on both sides of a shared physics step.
- [`IRenderSubsystem`](/reference/smoke-hosting/irendersubsystem/) (interface): Optional rendering hook implemented by GameSubsystem instances that participate in GameHost.RenderFrame in deterministic GameSubsystem.ExecutionOrder.
- [`IRendererResourceOwner`](/reference/smoke-hosting/irendererresourceowner/) (interface): Releases renderer-bound state even when the subsystem is disabled.
- [`MeshLod`](/reference/smoke-hosting/meshlod/) (struct): A simpler mesh that replaces the one of a MeshVisual while it is small on screen.
- [`MeshVisual`](/reference/smoke-hosting/meshvisual/) (struct): Describes a renderable mesh representation with an instance scale and optional textures.
- [`PhysicsModule`](/reference/smoke-hosting/physicsmodule/) (class): Queries borrow the world.
- [`PhysicsStepSubsystem`](/reference/smoke-hosting/physicsstepsubsystem/) (class)
- [`PreparedScene`](/reference/smoke-hosting/preparedscene/) (class): Consumer-built CPU scene payload ready to be committed to a renderer.
- [`PrimitiveMeshBuilder`](/reference/smoke-hosting/primitivemeshbuilder/) (class)
- [`Primitives`](/reference/smoke-hosting/primitives/) (class): Creates reusable primitive visuals backed by shared unit meshes.
- [`RenderStepContext`](/reference/smoke-hosting/renderstepcontext/) (struct): Per-frame rendering slice passed to IRenderSubsystem.OnRender via GameHost.RenderFrame.
- [`ResidencyBudgetOverflowPolicy`](/reference/smoke-hosting/residencybudgetoverflowpolicy/) (enum): Policy applied by SceneResidencyController.Replace when keeping source and target resident simultaneously would exceed batch capacity.
- [`ResidentSceneHandle`](/reference/smoke-hosting/residentscenehandle/) (struct): Generational handle identifying one resident scene slot owned by a SceneResidencyController.
- [`ResidentSceneState`](/reference/smoke-hosting/residentscenestate/) (enum): Lifecycle state of a slot inside a SceneResidencyController.
- [`SceneLayer`](/reference/smoke-hosting/scenelayer/) (struct): A typed handle identifying one visual layer owned by a SceneLayerController.
- [`SceneLayerController`](/reference/smoke-hosting/scenelayercontroller/) (class): Optional visual layer controller for a GameScene.
- [`SceneResidencyController`](/reference/smoke-hosting/sceneresidencycontroller/) (class): Opt-in multi-scene residency controller that manages independent GameScene instances (persistent and additive areas) with generational handles, off-tick CPU preparation, atomic frame-boundary commit/replace, batch-budget enforcement, renderer ownership enforcement, and safe deferred GPU resource ret
- [`SkinnedVisual`](/reference/smoke-hosting/skinnedvisual/) (struct): A skinned mesh, its model-space bounds and optional textures for GameScene.AddSkinned.
- [`StageCatalog`](/reference/smoke-hosting/stagecatalog/) (class): Validated, order-independent progression graph of stages, entry points, and directed transitions.
- [`StageDefinition`](/reference/smoke-hosting/stagedefinition/) (class): Immutable definition of one stage and its stable entry points.
- [`StageTransitionCompletedEvent`](/reference/smoke-hosting/stagetransitioncompletedevent/) (struct): Event published exactly once on a committed stage transition.
- [`StageTransitionCoordinator`](/reference/smoke-hosting/stagetransitioncoordinator/) (class): Coordinates stage transition requests, off-tick scene preparation, validation, frame-boundary atomic commit, and source cleanup over StageCatalog and SceneResidencyController.
- [`StageTransitionDefinition`](/reference/smoke-hosting/stagetransitiondefinition/) (struct): Directed transition edge between stages in a StageCatalog.
- [`StageTransitionRequestStatus`](/reference/smoke-hosting/stagetransitionrequeststatus/) (enum): Result of requesting a stage transition.
