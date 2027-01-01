---
title: Smoke.Camera
description: "Public types in Smoke.Camera: 29."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`CameraPose`](/reference/smoke-camera/camerapose/) (struct): Computed camera pose for a single frame.
- [`CameraPoseBlender`](/reference/smoke-camera/cameraposeblender/) (struct): Smoothly blends from a captured starting CameraPose toward a live target pose using smoothstep easing, spherical direction interpolation, and zero allocations.
- [`CameraShakeOffset`](/reference/smoke-camera/camerashakeoffset/) (struct): Additive translational and angular shake offset produced by CameraTrauma.
- [`CameraTrauma`](/reference/smoke-camera/cameratrauma/) (struct): Perlin-noise quadratic camera trauma/shake generator with deterministic decay and zero allocations.
- [`ChaseCameraFraming`](/reference/smoke-camera/chasecameraframing/) (struct): Where the driving camera orbits and how wide it sees for one frame.
- [`ChaseCameraSettings`](/reference/smoke-camera/chasecamerasettings/) (struct): Tuning for VehicleChaseCamera.
- [`ChaseFollowState`](/reference/smoke-camera/chasefollowstate/) (struct): Per-vehicle memory of whether the chase camera has turned to watch a reverse.
- [`ChaseFollowTarget`](/reference/smoke-camera/chasefollowtarget/) (struct): Where the chase camera should swing this frame.
- [`CinematicAudioCue`](/reference/smoke-camera/cinematicaudiocue/) (struct): Audio command cue owned by the cinematic sequence.
- [`CinematicCameraKey`](/reference/smoke-camera/cinematiccamerakey/) (struct): Keyframed 3D camera pose along a cinematic track.
- [`CinematicClipCue`](/reference/smoke-camera/cinematicclipcue/) (struct): Authored animation clip playback cue (no procedural skeletal timelines).
- [`CinematicEventCue`](/reference/smoke-camera/cinematiceventcue/) (struct): Gameplay/narrative event cue with deterministic priority for coincident timestamps and explicit skip policy.
- [`CinematicPlaybackState`](/reference/smoke-camera/cinematicplaybackstate/) (enum): Playback state of a CinematicSequencer.
- [`CinematicSequenceDefinition`](/reference/smoke-camera/cinematicsequencedefinition/) (class): Immutable definition of a multi-track 3D cinematic sequence.
- [`CinematicSequencer`](/reference/smoke-camera/cinematicsequencer/) (class): Opt-in 3D cinematic sequence player with typed camera/clip/audio/subtitle/event tracks, smooth interpolation + hard cuts, deterministic coincident-key priority, safe camera and reference-counted input lock restoration, skip-with-state-convergence, and checkpoint support.
- [`CinematicSinks`](/reference/smoke-camera/cinematicsinks/) (struct): Optional output sinks invoked by CinematicSequencer.
- [`CinematicSubtitleCue`](/reference/smoke-camera/cinematicsubtitlecue/) (struct): Subtitle display cue owned by the cinematic sequence.
- [`DiagnosticCameraController`](/reference/smoke-camera/diagnosticcameracontroller/) (class): Allocation-free runtime diagnostic camera controller supporting free-fly inspection (composing an optional FreeLookController) and top-down orthographic inspection with adjustable elevation/zoom.
- [`DiagnosticCameraMode`](/reference/smoke-camera/diagnosticcameramode/) (enum): Runtime diagnostic camera mode used to inspect world geometry, physics colliders, and spatial zones.
- [`DiagnosticOverlayFlags`](/reference/smoke-camera/diagnosticoverlayflags/) (enum): Bitmask of runtime diagnostic visualizations associated with DiagnosticCameraController.
- [`FollowCameraController`](/reference/smoke-camera/followcameracontroller/) (class): Follows a scene entity with a fixed yaw, pitch and distance.
- [`FreeLookController`](/reference/smoke-camera/freelookcontroller/) (class): Orbits independently of the movement yaw and eases back when released.
- [`InputLockCoordinator`](/reference/smoke-camera/inputlockcoordinator/) (class): Reference-counted input lock coordinator so cinematic release never unlocks another owner's input lock.
- [`MountedCameraState`](/reference/smoke-camera/mountedcamerastate/) (struct): Per-camera memory of VehicleMountedCamera.Damp.
- [`OverShoulderCameraController`](/reference/smoke-camera/overshouldercameracontroller/) (class): Over-the-shoulder camera for third-person shooters.
- [`ShoulderSwapController`](/reference/smoke-camera/shoulderswapcontroller/) (struct): Smoothly blends the third-person over-shoulder camera offset between right (+1) and left (-1) shoulders.
- [`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/) (class): Extensible third-person orbit/spring-arm camera base class.
- [`VehicleChaseCamera`](/reference/smoke-camera/vehiclechasecamera/) (class): Third-person chase framing for driving, following the conventions of open-world driving games: the camera looks at a point ahead of the vehicle rather than at the vehicle, so the vehicle sits in the lower part of the screen and the road ahead stays visible; the look-ahead, boom length and field of v
- [`VehicleMountedCamera`](/reference/smoke-camera/vehiclemountedcamera/) (class): Vehicle-mounted views such as hood and cockpit.
