---
title: Smoke.Inspection
description: "Public types in Smoke.Inspection: 59."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`AnimationEntityInspection`](/reference/smoke-inspection/animationentityinspection/) (class)
- [`AnimationInspectionProvider`](/reference/smoke-inspection/animationinspectionprovider/) (class)
- [`AnimationJointInspection`](/reference/smoke-inspection/animationjointinspection/) (class)
- [`AnimationSubsystemInspection`](/reference/smoke-inspection/animationsubsysteminspection/) (class)
- [`AudioInspectionProvider`](/reference/smoke-inspection/audioinspectionprovider/) (class)
- [`AudioSignalMeasurement`](/reference/smoke-inspection/audiosignalmeasurement/) (class)
- [`AudioSourceInspection`](/reference/smoke-inspection/audiosourceinspection/) (class)
- [`AudioSubsystemInspection`](/reference/smoke-inspection/audiosubsysteminspection/) (class)
- [`CameraInspection`](/reference/smoke-inspection/camerainspection/) (class): Immutable copy of the observed camera state and derived orthonormal basis.
- [`CameraProjectionInspection`](/reference/smoke-inspection/cameraprojectioninspection/) (class): Observed perspective projection parameters.
- [`CameraSightlineInspection`](/reference/smoke-inspection/camerasightlineinspection/) (class)
- [`CameraVisibilityInspector`](/reference/smoke-inspection/cameravisibilityinspector/) (class)
- [`EntityBinding`](/reference/smoke-inspection/entitybinding/) (struct): Associates a caller-provided semantic identifier with an EntityBinding.Entity handle.
- [`EntityIdKind`](/reference/smoke-inspection/entityidkind/) (enum)
- [`EntityInspection`](/reference/smoke-inspection/entityinspection/) (class): Immutable snapshot of a single gameplay entity and its visual parts.
- [`EntityPartInspection`](/reference/smoke-inspection/entitypartinspection/) (class): Immutable snapshot of one visual part (primary visual or attachment) owned by an entity.
- [`EntityVisibilityInspection`](/reference/smoke-inspection/entityvisibilityinspection/) (class): Separates the CPU draw-enabled flag, conservative frustum intersection, and pixel occlusion.
- [`FrustumIntersection`](/reference/smoke-inspection/frustumintersection/) (enum)
- [`GroundSupportPolicy`](/reference/smoke-inspection/groundsupportpolicy/) (enum): Aggregation policy for multi-point ground support checks.
- [`InspectionArtifactPaths`](/reference/smoke-inspection/inspectionartifactpaths/) (class): Safe artifact path helpers matching the interoperability v1 directory layout.
- [`InspectionCameraInput`](/reference/smoke-inspection/inspectioncamerainput/) (struct): Caller-supplied camera state and optional observed viewport dimensions.
- [`InspectionCaptureMode`](/reference/smoke-inspection/inspectioncapturemode/) (enum)
- [`InspectionCoordinateSpace`](/reference/smoke-inspection/inspectioncoordinatespace/) (class): Explicit coordinate system, axis orientation, units, and projection conventions for reported vectors.
- [`InspectionCounts`](/reference/smoke-inspection/inspectioncounts/) (struct): Summary counts for a scene inspection snapshot.
- [`InspectionDetail`](/reference/smoke-inspection/inspectiondetail/) (struct): A single key/value diagnostic entry attached to an InspectionIssue.
- [`InspectionDetailKind`](/reference/smoke-inspection/inspectiondetailkind/) (enum)
- [`InspectionDetailValue`](/reference/smoke-inspection/inspectiondetailvalue/) (struct): A trimming-safe typed value stored in InspectionIssue.Details.
- [`InspectionIssue`](/reference/smoke-inspection/inspectionissue/) (class): An actionable diagnostic emitted during scene inspection.
- [`InspectionIssueSeverity`](/reference/smoke-inspection/inspectionissueseverity/) (enum)
- [`InspectionReportValidator`](/reference/smoke-inspection/inspectionreportvalidator/) (class): Reflection-free, Native AOT-safe contract validator and cross-report correlator for simulation.json, inspection.json, spatial.json, and visual.json.
- [`InspectionStatus`](/reference/smoke-inspection/inspectionstatus/) (enum)
- [`InspectionViewport`](/reference/smoke-inspection/inspectionviewport/) (struct): Observed viewport dimensions in pixels used to compute camera aspect ratio.
- [`LineOfSightStatus`](/reference/smoke-inspection/lineofsightstatus/) (enum)
- [`MaterialResourceInspection`](/reference/smoke-inspection/materialresourceinspection/) (class)
- [`NavigationInspectionProvider`](/reference/smoke-inspection/navigationinspectionprovider/) (class)
- [`NavigationInspectionStatus`](/reference/smoke-inspection/navigationinspectionstatus/) (enum)
- [`NavigationRouteInspection`](/reference/smoke-inspection/navigationrouteinspection/) (class)
- [`NavigationSubsystemInspection`](/reference/smoke-inspection/navigationsubsysteminspection/) (class)
- [`OcclusionStatus`](/reference/smoke-inspection/occlusionstatus/) (enum)
- [`PhysicsBodyInspection`](/reference/smoke-inspection/physicsbodyinspection/) (class)
- [`PhysicsInspectionProvider`](/reference/smoke-inspection/physicsinspectionprovider/) (class)
- [`PhysicsSubsystemInspection`](/reference/smoke-inspection/physicssubsysteminspection/) (class)
- [`PlanarSurfaceDescriptor`](/reference/smoke-inspection/planarsurfacedescriptor/) (struct): Planar surface descriptor used to detect coplanar z-fighting suspects.
- [`RenderingInspectionProvider`](/reference/smoke-inspection/renderinginspectionprovider/) (class)
- [`RenderingResourcesInspection`](/reference/smoke-inspection/renderingresourcesinspection/) (class)
- [`ReportContractEnvelope`](/reference/smoke-inspection/reportcontractenvelope/) (class): Parsed envelope extracted from any of the four contract v1 JSON reports.
- [`ReportValidationResult`](/reference/smoke-inspection/reportvalidationresult/) (class): Result of validating one or more JSON reports against the v1 interoperability contract.
- [`ResourceLoadState`](/reference/smoke-inspection/resourceloadstate/) (enum)
- [`SceneInspectionJsonWriter`](/reference/smoke-inspection/sceneinspectionjsonwriter/) (class): Trimming- and Native AOT-safe UTF-8 JSON serializer for SceneInspectionSnapshot.
- [`SceneInspectionRequest`](/reference/smoke-inspection/sceneinspectionrequest/) (class): Parameters controlling a single on-demand SceneInspector.Capture call.
- [`SceneInspectionSnapshot`](/reference/smoke-inspection/sceneinspectionsnapshot/) (class): Immutable, detached, read-only snapshot of a GameScene and optional camera state.
- [`SceneInspector`](/reference/smoke-inspection/sceneinspector/) (class): Captures structured, immutable, read-only snapshots of a GameScene on its owning thread.
- [`ShadowStateInspection`](/reference/smoke-inspection/shadowstateinspection/) (class)
- [`SpatialValidation`](/reference/smoke-inspection/spatialvalidation/) (class): Opt-in checks on one immutable checkpoint.
- [`SubsystemInspectionBundle`](/reference/smoke-inspection/subsysteminspectionbundle/) (class): Optional on-demand subsystem inspection payloads attached to a SceneInspectionSnapshot.
- [`TextureResourceInspection`](/reference/smoke-inspection/textureresourceinspection/) (class)
- [`UIElementInspection`](/reference/smoke-inspection/uielementinspection/) (class)
- [`UIInspectionProvider`](/reference/smoke-inspection/uiinspectionprovider/) (class)
- [`UISubsystemInspection`](/reference/smoke-inspection/uisubsysteminspection/) (class)
