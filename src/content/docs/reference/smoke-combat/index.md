---
title: Smoke.Combat
description: "Public types in Smoke.Combat: 44."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AimSwaySampler`](/reference/smoke-combat/aimswaysampler/) (class): Samples coherent drift and tremor with caller-supplied angular amplitudes and frequencies.
- [`AttackFacing`](/reference/smoke-combat/attackfacing/) (struct): Queues an action until its facing aligns or its waiting period expires.
- [`AttackTiming`](/reference/smoke-combat/attacktiming/) (struct): Tracks the anticipation and recovery phases of an attack.
- [`ConvergedAim`](/reference/smoke-combat/convergedaim/) (struct): The point under the crosshair and the direction from the muzzle that reaches it.
- [`DischargeResult`](/reference/smoke-combat/dischargeresult/) (enum)
- [`FirearmCycle`](/reference/smoke-combat/firearmcycle/) (struct): Magazine, condition and timed actions for a weapon with a finite ammunition supply.
- [`HitVolumeShapeKind`](/reference/smoke-combat/hitvolumeshapekind/) (enum): Analytical primitive shape for a joint-attached query volume.
- [`Hitscan`](/reference/smoke-combat/hitscan/) (class)
- [`HitscanResult`](/reference/smoke-combat/hitscanresult/) (struct)
- [`ImpactCoefficientResolver`](/reference/smoke-combat/impactcoefficientresolver/) (delegate): Consumer-supplied callback mapping typed region and material IDs to magnitude and posture multipliers.
- [`ImpactDirectionQuadrant`](/reference/smoke-combat/impactdirectionquadrant/) (enum): Directional quadrant of an impact relative to a target's facing vector.
- [`ImpactQuery`](/reference/smoke-combat/impactquery/) (struct): Parameters for a directional impact query.
- [`ImpactReactionResponse`](/reference/smoke-combat/impactreactionresponse/) (struct): Directional reaction and posture interrupt summary for consumer feedback.
- [`ImpactResolutionResult`](/reference/smoke-combat/impactresolutionresult/) (struct): Resolved impact contact produced by ImpactResolver.
- [`ImpactResolver`](/reference/smoke-combat/impactresolver/) (class): Allocation-free, deterministic impact query resolver supporting occlusion (including real IRaycastSource physics), instigator exclusion, multi-volume targets, stable tie-breaking, buffer saturation reporting, and non-finite input guards.
- [`ImpactTargetVolume`](/reference/smoke-combat/impacttargetvolume/) (struct): Typed target or occluder volume used in allocation-free impact resolution.
- [`LocalizedHitKind`](/reference/smoke-combat/localizedhitkind/) (enum): Kind of surface contacted by a localized hitscan or projectile query.
- [`LocalizedHitscanResult`](/reference/smoke-combat/localizedhitscanresult/) (struct): Result of a localized hitscan trace resolving world occluders and skeletal hit volumes together.
- [`LocalizedProjectileImpact`](/reference/smoke-combat/localizedprojectileimpact/) (struct): Impact summary produced by ProjectileFlight.StepLocalized.
- [`MeleeArcQuery`](/reference/smoke-combat/meleearcquery/) (struct): A frontal melee reach: a horizontal radius, an arc around the attack direction in XZ and a vertical tolerance, so a strike reaches targets on the same layer but not those on a bridge above or a trench below.
- [`MeleeContact`](/reference/smoke-combat/meleecontact/) (class): Checks the reach and physical clearance of a melee contact.
- [`MeleeContactTracker`](/reference/smoke-combat/meleecontacttracker/) (class): Opt-in, fixed-capacity deduplication tracker for multi-step melee sweeps.
- [`MeleeSweepHit`](/reference/smoke-combat/meleesweephit/) (struct): One target collected by a multi-target melee arc sweep, ordered from closest to furthest.
- [`MeleeSweepQuery`](/reference/smoke-combat/meleesweepquery/) (class): Allocation-free multi-target melee arc sweep built on MeleeArcQuery and MeleeContact.
- [`ParabolicArc`](/reference/smoke-combat/parabolicarc/) (class): Samples a gameplay trajectory under constant vertical acceleration.
- [`PostureMeter`](/reference/smoke-combat/posturemeter/) (struct): Configurable posture/interrupt meter with SimulationTime recovery delay, optional vulnerability window tracking, and directional reaction classification.
- [`ProceduralRecoilSpring`](/reference/smoke-combat/proceduralrecoilspring/) (struct): Second-order spring-damper driving procedural kickback and muzzle recovery without weapon-specific animations.
- [`ProjectileFlight`](/reference/smoke-combat/projectileflight/) (struct): A swept parabolic flight.
- [`RegionImpactDelta`](/reference/smoke-combat/regionimpactdelta/) (struct): Exact state transition produced by applying an impact to a region.
- [`RegionIntegritySet`](/reference/smoke-combat/regionintegrityset/) (class): Opt-in, allocation-free (after construction) container for consumer-defined per-region integrity, threshold transitions, depletion, and timed recovery.
- [`RegionIntegritySpec`](/reference/smoke-combat/regionintegrityspec/) (struct): Consumer-defined specification for a single localized region's integrity or accumulation state.
- [`RegionRecoveryDelta`](/reference/smoke-combat/regionrecoverydelta/) (struct): Exact state transition produced by recovering integrity on a region.
- [`SkeletalHitQuery`](/reference/smoke-combat/skeletalhitquery/) (class): Allocation-free, deterministic geometric queries (raycast, sphere overlap, sphere sweep) against SkeletalHitboxSets and WorldHitVolume buffers.
- [`SkeletalHitResult`](/reference/smoke-combat/skeletalhitresult/) (struct): Geometric contact result from a raycast, overlap, or sweep against skeletal hit volumes.
- [`SkeletalHitVolumeDescriptor`](/reference/smoke-combat/skeletalhitvolumedescriptor/) (struct): Immutable descriptor binding a geometric query volume to a pre-resolved skeleton joint index and a consumer-defined opaque region identifier.
- [`SkeletalHitboxSet`](/reference/smoke-combat/skeletalhitboxset/) (class): Opt-in, allocation-free (after construction) collection of skeletal query volumes bound to an arbitrary skeleton's pre-resolved joint indices.
- [`SteadyAimController`](/reference/smoke-combat/steadyaimcontroller/) (struct): Applies the supplied stabilization while the character can pay its stamina cost.
- [`SteadyAimState`](/reference/smoke-combat/steadyaimstate/) (struct): Aim sway, recoil, and reticle bloom multipliers produced by SteadyAimController.
- [`SupportSurfaceContact`](/reference/smoke-combat/supportsurfacecontact/) (struct): Contact details for a held object resting on rigid horizontal cover.
- [`SupportSurfaceQuery`](/reference/smoke-combat/supportsurfacequery/) (class): Allocation-free short-range raycast query that detects rigid horizontal cover beneath or just ahead of a held object (walls, fence rails, logs, stationary vehicle hoods) within bracing distance.
- [`ThirdPersonAim`](/reference/smoke-combat/thirdpersonaim/) (class): Converges an over-the-shoulder shot on the crosshair.
- [`WeaponBraceState`](/reference/smoke-combat/weaponbracestate/) (struct): Recoil, sway, bloom, and muscular fatigue attenuation multipliers produced by WeaponBracingController.
- [`WeaponBracingController`](/reference/smoke-combat/weaponbracingcontroller/) (struct): Allocation-free state tracker that applies recoil, breath sway, bloom, and extended-aim fatigue attenuation when a firearm is braced against rigid horizontal cover.
- [`WorldHitVolume`](/reference/smoke-combat/worldhitvolume/) (struct): Evaluated world-space hitbox volume ready for zero-allocation geometric queries.
