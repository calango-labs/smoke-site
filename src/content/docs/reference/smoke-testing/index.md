---
title: Smoke.Testing
description: "Public types in Smoke.Testing: 38."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`DriveControls<TGame>`](/reference/smoke-testing/drivecontrols-1/) (class): Turns the intention to drive into the input of one game.
- [`DriveIntent`](/reference/smoke-testing/driveintent/) (struct): What the scripted player wants while driving.
- [`GameTestObservation<TGame>`](/reference/smoke-testing/gametestobservation-1/) (struct): Per-advance observation passed to a one-shot callback without registering permanent host hooks.
- [`GameTestSession<TGame>`](/reference/smoke-testing/gametestsession-1/) (class): Headless simulation session for driving a real Game without a native window, GPU, physical audio output, or wall-clock waiting.
- [`GameTestSessionOptions`](/reference/smoke-testing/gametestsessionoptions/) (class): Configuration for a headless GameTestSession&lt;TGame>.
- [`PlayerControls<TGame>`](/reference/smoke-testing/playercontrols-1/) (class): What a ScriptedPlayer&lt;TGame> needs from the game: where the player is, what is around, and the size of the body.
- [`PlayerObstacle`](/reference/smoke-testing/playerobstacle/) (struct): Something to go around that the collision world does not contain, or that deserves a name in the error.
- [`PlayerPose`](/reference/smoke-testing/playerpose/) (struct): Where the player is, as a person looking at the screen would know it.
- [`ReplayDifference`](/reference/smoke-testing/replaydifference/) (class)
- [`ReplayResult`](/reference/smoke-testing/replayresult/) (class)
- [`ReplayScenario<TGame>`](/reference/smoke-testing/replayscenario-1/) (class)
- [`ReplaySetup`](/reference/smoke-testing/replaysetup/) (class)
- [`ReplayValue`](/reference/smoke-testing/replayvalue/) (class)
- [`ScriptedPlayer<TGame>`](/reference/smoke-testing/scriptedplayer-1/) (class): Walks and drives a headless game to a destination by using only player input.
- [`SeedFailure`](/reference/smoke-testing/seedfailure/) (class): A run that failed with one seed.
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
- [`SimulationSeeds`](/reference/smoke-testing/simulationseeds/) (class): Runs one script with several seeds and keeps the recording of the runs that fail.
- [`SimulationSeedsException`](/reference/smoke-testing/simulationseedsexception/) (class): One or more seeds failed.
- [`SimulationTimingSummary`](/reference/smoke-testing/simulationtimingsummary/) (class)
- [`SimulationWaitFailureKind`](/reference/smoke-testing/simulationwaitfailurekind/) (enum): Distinguishes why a bounded GameTestSession.RunUntil wait failed.
- [`WalkControls<TGame>`](/reference/smoke-testing/walkcontrols-1/) (class): Turns the intention to walk into the input of one game.
- [`WalkIntent`](/reference/smoke-testing/walkintent/) (struct): What the scripted player wants while walking.
