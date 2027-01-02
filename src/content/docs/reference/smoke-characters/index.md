---
title: Smoke.Characters
description: "Public types in Smoke.Characters: 60."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`ActiveRagdollSlotView`](/reference/smoke-characters/activeragdollslotview/) (struct): Read-only snapshot describing the active ragdoll slot currently assigned to an entity.
- [`ActiveRagdollState`](/reference/smoke-characters/activeragdollstate/) (enum): Lifecycle phase of a pooled active ragdoll slot.
- [`AnimatedCharacter`](/reference/smoke-characters/animatedcharacter/) (class): One animated, skinned character in a GameScene.
- [`AnimationMarker<TEvent>`](/reference/smoke-characters/animationmarker-1/) (struct)
- [`ApproachPath`](/reference/smoke-characters/approachpath/) (struct): The walk to the driver door: up to four points (start, at most two corners of the vehicle, the door spot), so a player on the far side walks around the vehicle instead of through it.
- [`ArticulatedRigPool`](/reference/smoke-characters/articulatedrigpool/) (class): Opt-in, fixed-capacity pool of anatomy-agnostic ArticulatedBodyRig instances.
- [`AttachmentAdjustment`](/reference/smoke-characters/attachmentadjustment/) (struct): Rigid adjustment of an attachment in object space.
- [`AttachmentPlacement`](/reference/smoke-characters/attachmentplacement/) (class): Places an authored attachment frame on a target frame in the caller's coordinate space.
- [`CharacterAction`](/reference/smoke-characters/characteraction/) (struct): A one-shot clip played over the locomotion, such as an attack, a reload or a hit reaction.
- [`CharacterActionAttribute`](/reference/smoke-characters/characteractionattribute/) (class)
- [`CharacterAnimationControl`](/reference/smoke-characters/characteranimationcontrol/) (struct): Animation commands available to behavior modules during their tick.
- [`CharacterAnimationSet`](/reference/smoke-characters/characteranimationset/) (class): The clips that a kind of character plays.
- [`CharacterAnimator`](/reference/smoke-characters/characteranimator/) (class): Character animation parameters and layers.
- [`CharacterBehaviorAttribute`](/reference/smoke-characters/characterbehaviorattribute/) (class)
- [`CharacterBehaviorHost`](/reference/smoke-characters/characterbehaviorhost/) (class): Runs one base behavior and one action.
- [`CharacterLayer`](/reference/smoke-characters/characterlayer/) (class): One clip blended over what lies below it in an AnimatedCharacter, such as an aim pose or a hit reaction.
- [`CharacterLayerPlayback`](/reference/smoke-characters/characterlayerplayback/) (struct): Playback state for one layer.
- [`CharacterLayerSample`](/reference/smoke-characters/characterlayersample/) (struct)
- [`CharacterMotion`](/reference/smoke-characters/charactermotion/) (struct): Portable observations from simulation.
- [`CharacterRagdoll`](/reference/smoke-characters/characterragdoll/) (class): Hands the pose of an AnimatedCharacter to a RagdollRig and draws the simulated body.
- [`CharacterRagdoll.Adjustment`](/reference/smoke-characters/characterragdoll-adjustment/) (delegate): Changes the measured body, in metres and in the order of RagdollBone, for example to ignore a wide skirt.
- [`CharacterTickContext`](/reference/smoke-characters/charactertickcontext/) (struct)
- [`CharacterVisualBatch<THandle>`](/reference/smoke-characters/charactervisualbatch-1/) (struct): Tracks visibility for a single-instance character attachment batch.
- [`CharacterVisualSubmission`](/reference/smoke-characters/charactervisualsubmission/) (class)
- [`DodgeController`](/reference/smoke-characters/dodgecontroller/) (struct): Allocation-free directional dodge controller with invulnerability frames, ease-out burst speed, encumbrance scaling, and recovery cooldown.
- [`HandReach`](/reference/smoke-characters/handreach/) (struct): Radial limits around a joint, expressed in the same space as the requested hand position.
- [`HeldObjectContact`](/reference/smoke-characters/heldobjectcontact/) (struct): Independent per-actor contact state.
- [`HeldObjectReach`](/reference/smoke-characters/heldobjectreach/) (class)
- [`ICharacterAction`](/reference/smoke-characters/icharacteraction/) (interface)
- [`ICharacterBehavior`](/reference/smoke-characters/icharacterbehavior/) (interface)
- [`MovementStance`](/reference/smoke-characters/movementstance/) (enum): Character movement posture controlling speed, acoustic noise, visual exposure, and camera framing.
- [`ObstacleProbe`](/reference/smoke-characters/obstacleprobe/) (class): Static geometry probes shared by traversal controllers.
- [`ObstacleTraversalController`](/reference/smoke-characters/obstacletraversalcontroller/) (struct): Allocation-free obstacle vault and ledge mantle controller supporting both authored vault markers and generic static-geometry raycast probes in IRaycastSource.
- [`PhysicalRecoveryCoordinator`](/reference/smoke-characters/physicalrecoverycoordinator/) (class): Opt-in, allocation-free coordinator for safe handoff of movement authority between an ArticulatedBodyRig and a CharacterController.
- [`PhysicalRecoveryPhase`](/reference/smoke-characters/physicalrecoveryphase/) (enum): Explicit authority phase tracked by PhysicalRecoveryCoordinator.
- [`PhysicalRecoveryPlan`](/reference/smoke-characters/physicalrecoveryplan/) (struct): Validated spatial placement and geometric orientation plan for recovering a character from physics to animation.
- [`RagdollReactionPool`](/reference/smoke-characters/ragdollreactionpool/) (class): Fixed-capacity pool of RagdollRig instances for scalable active-ragdoll combat and trauma reactions without per-frame heap allocations.
- [`RigidWearableFit`](/reference/smoke-characters/rigidwearablefit/) (class): Fits a rigid wearable to a skinned surface along its authored attachment axis.
- [`SecondaryBoneCapsule`](/reference/smoke-characters/secondarybonecapsule/) (struct): Capsule collider used to deflect secondary cloth/strap bones away from body limbs.
- [`SecondaryBoneChain`](/reference/smoke-characters/secondarybonechain/) (class): Allocation-free Verlet particle chain for secondary garment hems, backpack straps, and antennas.
- [`ShallowWaterDrag`](/reference/smoke-characters/shallowwaterdrag/) (struct): Movement speed and acoustic modifiers imposed by wading through shallow water.
- [`SkinnedMeshAssembler`](/reference/smoke-characters/skinnedmeshassembler/) (class): Collects visible mesh subsets in input order, then assembles them outside pose evaluation.
- [`SkinnedMeshBodyMasker`](/reference/smoke-characters/skinnedmeshbodymasker/) (class): Prunes triangles from a skinned body mesh whose vertices fall inside a garment's opaque UV body mask, eliminating hidden overdraw and sleeve/collar poke-through (Mutable-style body masking).
- [`SkinnedMeshPart`](/reference/smoke-characters/skinnedmeshpart/) (struct): A tagged, independently visible mesh subset in a shared skin and texture index space.
- [`StaminaPool`](/reference/smoke-characters/staminapool/) (struct): Allocation-free stamina budget with recovery delay and exhaustion hysteresis (remains exhausted until stamina recovers to at least the configured fraction of StaminaPool.Max).
- [`StanceProfile`](/reference/smoke-characters/stanceprofile/) (struct): Gameplay and camera modifiers associated with a MovementStance.
- [`StepCadence`](/reference/smoke-characters/stepcadence/) (class): Advances a cyclic phase and reports when it crosses a step boundary.
- [`SurfaceSwimming`](/reference/smoke-characters/surfaceswimming/) (class): Swimming and diving rules for the on-foot player.
- [`SwimmingProfile`](/reference/smoke-characters/swimmingprofile/) (struct): Depths in metres and speed caps in metres per second for a swimmer.
- [`TerrainTraversalRules`](/reference/smoke-characters/terraintraversalrules/) (class): Stateless, allocation-free terrain traversal modifiers for steep slopes and shallow water.
- [`TwoWheelLean`](/reference/smoke-characters/twowheellean/) (struct): Drawn lean of a two-wheeler whose physics chassis stays upright: the bank that balances the turn it is making (tan φ = v·ω / g), followed by a critically damped spring so it rolls into and out of corners, or the tilt onto its side stand while parked.
- [`VaultKind`](/reference/smoke-characters/vaultkind/) (enum): Type of obstacle traversal currently active for the character capsule.
- [`VaultWorldContacts`](/reference/smoke-characters/vaultworldcontacts/) (struct): World-space hand support and foot clearance contacts during an active vault or ledge mantle.
- [`VehicleApproachRoute`](/reference/smoke-characters/vehicleapproachroute/) (class): Plans the walk to a spot beside a vehicle in its chassis frame (centre at the origin, box half extents on X and Z): the shortest route that keeps clear of the body, through the corners of a clearance box around it when the straight line would cross the vehicle.
- [`VehicleExit`](/reference/smoke-characters/vehicleexit/) (class): Exit geometry in chassis space with the nose toward -Z and driver on -X.
- [`VehicleExitGeometry`](/reference/smoke-characters/vehicleexitgeometry/) (struct): Distances and anchor offsets in metres relative to the chassis centre.
- [`VehicleExitSide`](/reference/smoke-characters/vehicleexitside/) (enum): Where the driver climbs out.
- [`VehicleSeat<TOccupant>`](/reference/smoke-characters/vehicleseat-1/) (struct): Tracks seat occupancy independently of the vehicle and its entry rules.
- [`VehicleWheelPose`](/reference/smoke-characters/vehiclewheelpose/) (struct): Interpolates presentation samples, taking the shortest path around the spin axis.
- [`Vitality`](/reference/smoke-characters/vitality/) (class): Applies damage to a living health value and reports a newly depleted value.
