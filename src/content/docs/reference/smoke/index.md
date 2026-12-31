---
title: Smoke
description: "Public types in Smoke: 11."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`ApplicationWindow`](/reference/smoke/applicationwindow/) (class): High-level facade over the application window.
- [`AtomicFile`](/reference/smoke/atomicfile/) (class): Crash-safe atomic file replacement via temporary sibling write, disk flush, and overwrite move.
- [`Game`](/reference/smoke/game/) (class): Optional fixed-step game entry point.
- [`GameOptions`](/reference/smoke/gameoptions/) (class): Centralized, strongly typed configuration for a Game session.
- [`GameWindow`](/reference/smoke/gamewindow/) (class): Adapts a game to the runtime.
- [`GraphicsOptions`](/reference/smoke/graphicsoptions/) (class): Graphics quality preset, locks, and custom group mappers applied before Game.ConfigureRenderer.
- [`HearingRange`](/reference/smoke/hearingrange/) (struct): Omnidirectional hearing range for a planar or spatial simulation.
- [`MeleeArcQuery`](/reference/smoke/meleearcquery/) (struct): A frontal melee reach: a horizontal radius, an arc around the attack direction in XZ and a vertical tolerance, so a strike reaches targets on the same layer but not those on a bridge above or a trench below.
- [`SaveCoordinator<TSnapshot>`](/reference/smoke/savecoordinator-1/) (class): Coordinates ordered off-thread save writes to a single exclusively owned file path.
- [`SightCone`](/reference/smoke/sightcone/) (struct): Range and horizontal field-of-view checks for a sight query.
- [`WindowOptions`](/reference/smoke/windowoptions/) (class): Configuration options for the application window, validated before native resources are created.
