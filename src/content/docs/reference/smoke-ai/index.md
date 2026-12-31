---
title: Smoke.AI
description: "Public types in Smoke.AI: 18."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`ActionReservationHandle`](/reference/smoke-ai/actionreservationhandle/) (struct): Generational handle identifying an active action reservation in an ActionReservationPool.
- [`ActionReservationPool`](/reference/smoke-ai/actionreservationpool/) (class): Opt-in, fixed-capacity, allocation-free (after construction) coordinator for limited-concurrency agent actions against targets.
- [`ApproachCandidateValidator`](/reference/smoke-ai/approachcandidatevalidator/) (delegate): Consumer callback validating and optionally projecting a candidate approach position (e.g., onto a navmesh, verifying reachability or line-of-sight) and returning a game-defined preference score (higher is better).
- [`ApproachReservation`](/reference/smoke-ai/approachreservation/) (class): Tests whether two planned approaches overlap near a common destination and selects spaced approach positions.
- [`ApproachRingQuery`](/reference/smoke-ai/approachringquery/) (struct): Parameters for deterministic 3D ring/sector approach position selection around a target.
- [`GoalAction`](/reference/smoke-ai/goalaction/) (struct): Bit masks describe required facts and the facts added or removed by an action.
- [`GoalPlanner`](/reference/smoke-ai/goalplanner/) (class): Depth-limited forward search.
- [`GridNavMeshStreamer`](/reference/smoke-ai/gridnavmeshstreamer/) (class): Streams tiles on a zero-origin grid.
- [`LocalHeightfieldNavigator`](/reference/smoke-ai/localheightfieldnavigator/) (class): Allocation-free, AOT-safe local heightfield navigator backed by HeightfieldSearch.
- [`MotionStallDetector`](/reference/smoke-ai/motionstalldetector/) (struct): Detects sustained lack of progress in the requested direction.
- [`RoutineStep<TActivity>`](/reference/smoke-ai/routinestep-1/) (struct): A timed activity and its destination in a recurring agent routine.
- [`StateMachine<TState>`](/reference/smoke-ai/statemachine-1/) (struct): Lightweight, zero-allocation finite-state tracker for enum-based AI and gameplay states.
- [`StepWorkBudget`](/reference/smoke-ai/stepworkbudget/) (class): Deterministic work admission.
- [`ThreatSummary`](/reference/smoke-ai/threatsummary/) (struct): Accumulates proximity and pressure indicators for the caller's defense policy.
- [`TypedBlackboard`](/reference/smoke-ai/typedblackboard/) (class): Fixed-capacity, zero-allocation, Native AOT-safe typed blackboard keyed by integer IDs (e.g.
- [`UtilityCurve`](/reference/smoke-ai/utilitycurve/) (enum): Standard response curves mapping normalized \[0, 1\] inputs to \[0, 1\] utility scores.
- [`UtilityOption`](/reference/smoke-ai/utilityoption/) (struct): Scored candidate action passed to UtilitySelector.
- [`UtilitySelector`](/reference/smoke-ai/utilityselector/) (class): Zero-allocation curve evaluation and hysteresis-aware action selection for Utility AI.
