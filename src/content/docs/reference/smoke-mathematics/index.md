---
title: Smoke.Mathematics
description: "Public types in Smoke.Mathematics: 16."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AngleMath`](/reference/smoke-mathematics/anglemath/) (class): Portable radian angle helpers for yaw, camera orbit, and steering.
- [`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/) (struct): A closed axis-aligned box.
- [`BoundingSphere`](/reference/smoke-mathematics/boundingsphere/) (struct): A closed 3D sphere.
- [`Camera3D`](/reference/smoke-mathematics/camera3d/) (struct): Portable orbit/follow and free-look 3D camera math matching Smoke's row-vector, \[0, 1\] Vulkan depth conventions.
- [`CameraOcclusionHit`](/reference/smoke-mathematics/cameraocclusionhit/) (enum): Result of testing an obstacle against the camera-to-character sightline corridor.
- [`CameraSightline`](/reference/smoke-mathematics/camerasightline/) (struct): Tapered 3D view corridor from the camera eye to a character's vertical span, used to detect and hide foliage or props obstructing the camera's view of the character.
- [`LinearColor`](/reference/smoke-mathematics/linearcolor/) (struct): Portable linear RGB / RGBA color value and color-science conversions (sRGB transfer function, Kelvin correlated color temperature, and perceptual Oklab interpolation) for shaders, lighting presets, and materials.
- [`Noise2D`](/reference/smoke-mathematics/noise2d/) (class): Deterministic, zero-allocation 2D gradient noise, fractional Brownian motion (FBM), and spatial cell hashing with portable Vector SIMD batch and grid evaluation.
- [`Ray3`](/reference/smoke-mathematics/ray3/) (struct): A 3D ray with origin and unit direction.
- [`ScalarMath`](/reference/smoke-mathematics/scalarmath/) (class): Portable scalar helpers shared by gameplay, terrain and presentation code.
- [`SpatialHashGrid`](/reference/smoke-mathematics/spatialhashgrid/) (class): Fixed-capacity, zero-allocation 3D spatial hash grid for exact sphere and axis-aligned box proximity queries.
- [`SpringDamper`](/reference/smoke-mathematics/springdamper/) (class): Unconditionally stable, zero-allocation analytical solver for the damped harmonic oscillator (x'' + 2ζω\_n x' + ω\_n² (x - target) = 0), supporting underdamped, critically damped, and overdamped regimes for arbitrary positive time steps.
- [`Transform3`](/reference/smoke-mathematics/transform3/) (struct): A 3D transform with a unit quaternion and an explicit scale.
- [`UprightCapsule`](/reference/smoke-mathematics/uprightcapsule/) (struct): An upright capsule defined by feet position, total height, and radius in a Y-up world.
- [`ViewFrustum`](/reference/smoke-mathematics/viewfrustum/) (struct): A conservative visibility test for a row-vector clip transform with depth in \[0, w\].
- [`ViewFrustum.TransformedBox`](/reference/smoke-mathematics/viewfrustum-transformedbox/) (struct): A box center and three scaled axes in world space.
