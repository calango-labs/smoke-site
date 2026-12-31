---
title: Smoke.Narrative
description: "Public types in Smoke.Narrative: 13."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`BarkCandidate`](/reference/smoke-narrative/barkcandidate/) (struct): Situational vocalization candidate evaluated by BarkSelector.
- [`BarkSelector`](/reference/smoke-narrative/barkselector/) (struct): Allocation-free situational bark selector enforcing per-speaker/category cooldowns and blackboard preconditions.
- [`DialogueChoice`](/reference/smoke-narrative/dialoguechoice/) (struct): Authored dialogue branch option referencing a target node (-1 terminates the conversation).
- [`DialogueNode`](/reference/smoke-narrative/dialoguenode/) (struct): Single dialogue node referencing a contiguous slice of DialogueChoice entries.
- [`DialogueRunner`](/reference/smoke-narrative/dialoguerunner/) (struct): Deterministic, zero-allocation dialogue state machine executing over caller-supplied node/choice tables and mutating NarrativeBlackboard without string allocations.
- [`NarrativeBlackboard`](/reference/smoke-narrative/narrativeblackboard/) (struct): Fixed-capacity, zero-allocation narrative state store for ethical decisions, community alliances, character deaths, and story milestones.
- [`NarrativeCondition`](/reference/smoke-narrative/narrativecondition/) (struct): Blackboard precondition evaluated before exposing a dialogue choice or bark.
- [`NarrativeEffect`](/reference/smoke-narrative/narrativeeffect/) (struct): Blackboard mutation applied when entering a dialogue node or selecting a choice.
- [`NarrativeFactEntry`](/reference/smoke-narrative/narrativefactentry/) (struct): Single persisted entry inside NarrativeBlackboard.
- [`NarrativeFactId`](/reference/smoke-narrative/narrativefactid/) (struct): Stable, reflection-free 32-bit FNV-1a identifier for a narrative fact or ethical choice.
- [`RadioSignalQuality`](/reference/smoke-narrative/radiosignalquality/) (struct): Result of terrain diffraction and line-of-sight evaluation for shortwave radio reception.
- [`SignalSelection`](/reference/smoke-narrative/signalselection/) (class): Resolves the first authored signal in range and the distance to the nearest signal when none match.
- [`TopographicRadioAttenuation`](/reference/smoke-narrative/topographicradioattenuation/) (class): Pure, zero-allocation evaluator computing analog radio attenuation caused by mountain ridges and valleys between a transmitter and receiver.
