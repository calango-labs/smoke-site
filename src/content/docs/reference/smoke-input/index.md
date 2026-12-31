---
title: Smoke.Input
description: "Public types in Smoke.Input: 5."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AnalogCurvePreset`](/reference/smoke-input/analogcurvepreset/) (enum): Response curve preset shaping analog stick deflection into gameplay input.
- [`AnalogResponseCurve`](/reference/smoke-input/analogresponsecurve/) (struct): Configurable analog stick response curve supporting inner/outer deadzones, exponential/S-curve shaping, and sensitivity scaling with zero heap allocations.
- [`BufferedPress`](/reference/smoke-input/bufferedpress/) (struct): Retains a press until the simulation consumes or clears it.
- [`HoldTrigger`](/reference/smoke-input/holdtrigger/) (struct): Triggers once per continuous hold that reaches the supplied duration.
- [`VibrationPulse`](/reference/smoke-input/vibrationpulse/) (struct): Combines time-limited haptic requests for a two-motor controller.
