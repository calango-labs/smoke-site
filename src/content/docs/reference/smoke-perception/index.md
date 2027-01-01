---
title: Smoke.Perception
description: "Public types in Smoke.Perception: 21."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AcousticEnvironmentZone`](/reference/smoke-perception/acousticenvironmentzone/) (enum): Macro acoustic environment classification derived from enclosure geometry.
- [`DeliveredStimulus`](/reference/smoke-perception/deliveredstimulus/) (struct): Delivered stimulus after spatial filtering, attenuation, obstruction, and deduplication.
- [`FrameAcousticAggregator`](/reference/smoke-perception/frameacousticaggregator/) (class): Fixed-capacity, zero-allocation per-frame acoustic event aggregator that coalesces overlapping stimuli within the same spatial cell (keeping the strongest stimulus) before broadcasting over AI receivers.
- [`HearingRange`](/reference/smoke-perception/hearingrange/) (struct): Omnidirectional hearing range for a planar or spatial simulation.
- [`ISensoryReceiver`](/reference/smoke-perception/isensoryreceiver/) (interface): Value-type or class receiver notified by SensoryBroadcast.
- [`IndoorAcousticPropagation`](/reference/smoke-perception/indooracousticpropagation/) (struct): Indoor acoustic pressure, external propagation scaling, and early-reflection send derived from enclosure geometry.
- [`InteriorAcousticsTracker`](/reference/smoke-perception/interioracousticstracker/) (struct): Tracks enclosed vs.
- [`ObservationAge`](/reference/smoke-perception/observationage/) (class): Queries tick-based observation freshness without unsigned underflow.
- [`ObservationMemory`](/reference/smoke-perception/observationmemory/) (class): Opt-in, per-observer, fixed-capacity memory storing the last actually observed information per (SourceId, Category).
- [`ObservationMemoryEntry`](/reference/smoke-perception/observationmemoryentry/) (struct): Snapshot of the last actually observed information for a given source and opaque category.
- [`PropagatedStimulus`](/reference/smoke-perception/propagatedstimulus/) (struct): Opaque sensory stimulus emitted into a StimulusPropagator.
- [`SensoryBroadcast`](/reference/smoke-perception/sensorybroadcast/) (class): Zero-allocation spatial broadcast helper for vision, hearing, and olfaction stimuli.
- [`SensoryBroadcast.EvaluateReceiver<TReceiver, TStimulus>`](/reference/smoke-perception/sensorybroadcast-evaluatereceiver-2/) (delegate)
- [`SensoryChannel`](/reference/smoke-perception/sensorychannel/) (enum): Sensory perception channel used by systemic AI stimuli.
- [`SensoryQueries`](/reference/smoke-perception/sensoryqueries/) (class): Allocation-free sensory queries over relative positions and caller-supplied signal conditions.
- [`SensoryStimulusEvent`](/reference/smoke-perception/sensorystimulusevent/) (struct): Immutable world-space sensory stimulus broadcast to nearby receivers.
- [`SightCone`](/reference/smoke-perception/sightcone/) (struct): Range and horizontal field-of-view checks for a sight query.
- [`SpatialCellGrid`](/reference/smoke-perception/spatialcellgrid/) (class): Fixed-capacity, zero-allocation 2D XZ spatial hash grid for accelerating sensory radius queries.
- [`StimulusObserverEndpoint`](/reference/smoke-perception/stimulusobserverendpoint/) (struct): Observer endpoint registered for spatial broadphase filtering during stimulus propagation.
- [`StimulusPropagationQuery`](/reference/smoke-perception/stimuluspropagationquery/) (struct): Context passed to a consumer's attenuation/obstruction evaluator after spatial broadphase filtering.
- [`StimulusPropagator`](/reference/smoke-perception/stimuluspropagator/) (class): Opt-in, allocation-free (once warmed) stimulus propagator that reuses SpatialCellGrid to filter observers spatially before running consumer-supplied attenuation/obstruction queries.
