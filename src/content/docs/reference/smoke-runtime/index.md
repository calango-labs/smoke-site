---
title: Smoke.Runtime
description: "Public types in Smoke.Runtime: 19."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AudioPreferences`](/reference/smoke-runtime/audiopreferences/) (struct): Audio bus percentages and mute state requested by the player.
- [`AudioPreferencesStore`](/reference/smoke-runtime/audiopreferencesstore/) (class): Loads and atomically saves versioned audio preferences at an application-selected path.
- [`AuthoredSceneViewport`](/reference/smoke-runtime/authoredsceneviewport/) (class): Owns the resident Vulkan batches for one authored scene.
- [`ControlBindingOverride`](/reference/smoke-runtime/controlbindingoverride/) (struct): A persisted custom binding override targeting a named action and binding slot.
- [`ControlPreferences`](/reference/smoke-runtime/controlpreferences/) (class): Camera sensitivity, Y-axis inversion, gamepad deadzones, and custom action remappings.
- [`ControlPreferencesStore`](/reference/smoke-runtime/controlpreferencesstore/) (class): Loads and atomically saves versioned control preferences at an application-selected path.
- [`IRuntimeApplication`](/reference/smoke-runtime/iruntimeapplication/) (interface): Application callbacks bound to the default Vulkan.VulkanViewportRenderer.
- [`IRuntimeApplication<TViewport>`](/reference/smoke-runtime/iruntimeapplication-1/) (interface): Graphics-API-agnostic application callbacks.
- [`RuntimeFrameTiming`](/reference/smoke-runtime/runtimeframetiming/) (struct): CPU wall time for the update and render calls in Stopwatch ticks.
- [`RuntimeMenu<TAction>`](/reference/smoke-runtime/runtimemenu-1/) (class): Hosts one stack of modal menu pages on the runtime thread.
- [`RuntimeMenuBindings`](/reference/smoke-runtime/runtimemenubindings/) (class): Single declarative binding table mapping physical keyboard, pointer, and gamepad events to RuntimeMenuInputAction for runtime modal menus.
- [`RuntimeMenuInputAction`](/reference/smoke-runtime/runtimemenuinputaction/) (enum): Semantic navigation actions consumed by RuntimeMenu&lt;TAction> and RuntimeMenuPage&lt;TAction>.
- [`RuntimeMenuItem<TAction>`](/reference/smoke-runtime/runtimemenuitem-1/) (struct): A selectable menu label and its application-defined action.
- [`RuntimeMenuPage<TAction>`](/reference/smoke-runtime/runtimemenupage-1/) (class): A vertical menu page with optional read-only text, keyboard navigation, and pointer selection.
- [`RuntimeMenuStyle`](/reference/smoke-runtime/runtimemenustyle/) (struct): Menu palette in linear RGB with straight alpha.
- [`RuntimeOptions`](/reference/smoke-runtime/runtimeoptions/) (class): Options for a runtime session.
- [`RuntimeOverlayCanvas`](/reference/smoke-runtime/runtimeoverlaycanvas/) (class): Zero-allocation reusable 2D overlay builder backed by pre-allocated ViewportOverlayRectangle storage and a scratch character buffer for runtime HUD and prompt rendering.
- [`RuntimeTextAlign`](/reference/smoke-runtime/runtimetextalign/) (enum): Horizontal alignment for bitmap text rendered on a RuntimeOverlayCanvas.
- [`SmokeRuntime`](/reference/smoke-runtime/smokeruntime/) (class): Owns the platform event loop and viewport renderer for a running application.
