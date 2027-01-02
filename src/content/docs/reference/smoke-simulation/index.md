---
title: Smoke.Simulation
description: "Public types in Smoke.Simulation: 17."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AttributeDefinition`](/reference/smoke-simulation/attributedefinition/) (struct): Definition of a single attribute's base value and clamping limits.
- [`AttributeModifierHandle`](/reference/smoke-simulation/attributemodifierhandle/) (struct): Opaque handle identifying a single modifier instance within an AttributeModifierSet.
- [`AttributeModifierOperation`](/reference/smoke-simulation/attributemodifieroperation/) (enum): Operation kind applied to an attribute's base value.
- [`AttributeModifierRecord`](/reference/smoke-simulation/attributemodifierrecord/) (struct): Serializable state of a single active modifier.
- [`AttributeModifierSet`](/reference/smoke-simulation/attributemodifierset/) (class): Opt-in, domain-agnostic attribute and modifier evaluator composed with SimulationTime (microseconds).
- [`AttributeModifierSetSnapshot`](/reference/smoke-simulation/attributemodifiersetsnapshot/) (class): Serializable snapshot of an AttributeModifierSet.
- [`AttributeStackingPolicy`](/reference/smoke-simulation/attributestackingpolicy/) (enum): Policy applied when adding a modifier that matches an existing active modifier from the same source.
- [`ClothEntity`](/reference/smoke-simulation/clothentity/) (class): Draws a ClothSimulation in a GameScene, with shadows and motion blur.
- [`PlannedResourceTransfer`](/reference/smoke-simulation/plannedresourcetransfer/) (struct): Planned single-step transfer along a directed connection in a ResourceTransferNetwork.
- [`ResourceConnectionSnapshot`](/reference/smoke-simulation/resourceconnectionsnapshot/) (struct): Serializable snapshot of a directed connection in a ResourceTransferNetwork.
- [`ResourceNodeSnapshot`](/reference/smoke-simulation/resourcenodesnapshot/) (struct): Serializable snapshot of a single node in a ResourceTransferNetwork.
- [`ResourceTransferNetwork`](/reference/smoke-simulation/resourcetransfernetwork/) (class): Opt-in, domain-agnostic discrete integer-unit directed resource transfer network with explicit two-phase planning and application, exact conservation, overflow-safe Int128 proportional contention resolution, and permutation-invariant determinism.
- [`ResourceTransferNetworkSnapshot`](/reference/smoke-simulation/resourcetransfernetworksnapshot/) (class): Serializable snapshot of a ResourceTransferNetwork.
- [`SpatialScalarField3D`](/reference/smoke-simulation/spatialscalarfield3d/) (class): Sparse, bounded-memory 3D scalar field supporting continuous sources, trilinear sampling across arbitrary negative/positive world coordinates, isotropic diffusion, and exponential dissipation.
- [`SpatialScalarField3DOptions`](/reference/smoke-simulation/spatialscalarfield3doptions/) (struct): Configuration for a sparse 3D scalar field (SpatialScalarField3D).
- [`StructuralSupportGraph`](/reference/smoke-simulation/structuralsupportgraph/) (class): Opt-in incremental topological support graph that tracks connectivity from structural pieces to ground/bedrock anchors across loaded and streamed-out regions.
- [`StructuralSupportStatus`](/reference/smoke-simulation/structuralsupportstatus/) (enum): Topological support status of a piece in a StructuralSupportGraph.
