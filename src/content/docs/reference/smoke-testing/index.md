---
title: Smoke.Testing
description: "Public types in Smoke.Testing: 27."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`GameTestObservation<TGame>`](/reference/smoke-testing/gametestobservation-1/) (struct): Per-advance observation passed to a one-shot callback without registering permanent host hooks.
- [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/) (class): Headless simulation session for driving a real Game without a native window, GPU, physical audio output, or wall-clock waiting.
- [`GameTestSessionOptions`](/reference/smoke-testing/gametestsessionoptions/) (class): Configuration for a headless GameTestSession&lt;TGame>.
- [`ReplayDifference`](/reference/smoke-testing/replaydifference/) (class)
- [`ReplayResult`](/reference/smoke-testing/replayresult/) (class)
- [`ReplayScenario<TGame>`](/reference/smoke-testing/replayscenario-1/) (class)
- [`ReplaySetup`](/reference/smoke-testing/replaysetup/) (class)
- [`ReplayValue`](/reference/smoke-testing/replayvalue/) (class)
- [`SimulationAdvanceResult`](/reference/smoke-testing/simulationadvanceresult/) (struct): Summary of time, logical frames, and fixed simulation steps processed by an advance call.
- [`SimulationArtifactPath`](/reference/smoke-testing/simulationartifactpath/) (class): Validates safe single-segment artifact identifiers and resolves deterministic report paths.
- [`SimulationCommandCategory`](/reference/smoke-testing/simulationcommandcategory/) (enum)
- [`SimulationCommandRecord`](/reference/smoke-testing/simulationcommandrecord/) (class): Bounded command record captured inside a GameTestSession&lt;TGame>.
- [`SimulationDetailKind`](/reference/smoke-testing/simulationdetailkind/) (enum)
- [`SimulationDetailValue`](/reference/smoke-testing/simulationdetailvalue/) (struct): Trim-safe typed value for structured issue details in simulation.json.
- [`SimulationExpectationException`](/reference/smoke-testing/simulationexpectationexception/) (class): Thrown when a bounded wait condition expires, stalls without progress, or observes invalid progress.
- [`SimulationHistorySummary`](/reference/smoke-testing/simulationhistorysummary/) (class)
- [`SimulationIssue`](/reference/smoke-testing/simulationissue/) (class): Structured issue emitted into simulation.json.
- [`SimulationIssueSeverity`](/reference/smoke-testing/simulationissueseverity/) (enum)
- [`SimulationProgressDirection`](/reference/smoke-testing/simulationprogressdirection/) (enum): Direction in which a game-supplied progress metric must move to count as progress.
- [`SimulationProgressRule<TGame>`](/reference/smoke-testing/simulationprogressrule-1/) (class): Game-supplied progress criterion for detecting stalled objectives during bounded simulation waits.
- [`SimulationRecording<TGame>`](/reference/smoke-testing/simulationrecording-1/) (class)
- [`SimulationReplay`](/reference/smoke-testing/simulationreplay/) (class)
- [`SimulationReplayRunner`](/reference/smoke-testing/simulationreplayrunner/) (class)
- [`SimulationReport`](/reference/smoke-testing/simulationreport/) (class): Interop contract v1 report (kind: "simulation") exported on demand to simulation.json using reflection-free UTF-8 JSON serialization.
- [`SimulationReportStatus`](/reference/smoke-testing/simulationreportstatus/) (enum)
- [`SimulationTimingSummary`](/reference/smoke-testing/simulationtimingsummary/) (class)
- [`SimulationWaitFailureKind`](/reference/smoke-testing/simulationwaitfailurekind/) (enum): Distinguishes why a bounded GameTestSession.RunUntil wait failed.
