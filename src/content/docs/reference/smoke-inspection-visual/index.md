---
title: Smoke.Inspection.Visual
description: "Public types in Smoke.Inspection.Visual: 27."
editUrl: false
tableOfContents: false
prev: false
next: false
---

- [`VisualAlphaComparisonMode`](/reference/smoke-inspection-visual/visualalphacomparisonmode/) (enum): Defines whether the alpha channel contributes to per-pixel max absolute channel error.
- [`VisualArtifactsMetadata`](/reference/smoke-inspection-visual/visualartifactsmetadata/) (class): Relative artifact paths written inside the part output directory.
- [`VisualCaptureController`](/reference/smoke-inspection-visual/visualcapturecontroller/) (class): Non-blocking state machine orchestrating opt-in frame readback over IViewportRenderer.
- [`VisualCaptureMetadata`](/reference/smoke-inspection-visual/visualcapturemetadata/) (class): Capture environment metadata distinguishing GPU, driver, surface format, and configuration.
- [`VisualCaptureOutcome`](/reference/smoke-inspection-visual/visualcaptureoutcome/) (class): Result produced when a capture finishes, fails, times out, or is cancelled.
- [`VisualCaptureRequest`](/reference/smoke-inspection-visual/visualcapturerequest/) (class): Configuration for one opt-in frame capture executed via IFrameCapture.
- [`VisualComparisonMetrics`](/reference/smoke-inspection-visual/visualcomparisonmetrics/) (struct): Transparent summary metrics from comparing two compatible RGBA8 buffers.
- [`VisualComparisonOptions`](/reference/smoke-inspection-visual/visualcomparisonoptions/) (class): Explicit tolerance, alpha policy, and rectangular masks for pure RGBA visual comparison.
- [`VisualComparisonResult`](/reference/smoke-inspection-visual/visualcomparisonresult/) (class): Outcome of a pure RGBA8 visual comparison, including an optional highlighted diff image.
- [`VisualDeterministicRenderer`](/reference/smoke-inspection-visual/visualdeterministicrenderer/) (class): Stabilizes temporal renderer settings for repeatable visual captures.
- [`VisualDiffBounds`](/reference/smoke-inspection-visual/visualdiffbounds/) (struct): Tight axis-aligned pixel rectangle enclosing all divergent unmasked pixels.
- [`VisualEvaluationOutcome`](/reference/smoke-inspection-visual/visualevaluationoutcome/) (class): Result bundle produced by VisualEvaluationRunner.Evaluate.
- [`VisualEvaluationRunner`](/reference/smoke-inspection-visual/visualevaluationrunner/) (class): Writes actual.png, diff.png, and visual.json without ever overwriting approved references.
- [`VisualHardwareAvailability`](/reference/smoke-inspection-visual/visualhardwareavailability/) (class): Probe result reporting whether real GPU swapchain readback is available on this machine.
- [`VisualHardwarePolicy`](/reference/smoke-inspection-visual/visualhardwarepolicy/) (class): Decides whether missing hardware capability produces an explicit skip or mandatory failure.
- [`VisualImageBuffer`](/reference/smoke-inspection-visual/visualimagebuffer/) (class): Strictly validated, tightly packed RGBA8 image buffer with explicit dimensions, pixel format, color space, and row orientation.
- [`VisualImageComparer`](/reference/smoke-inspection-visual/visualimagecomparer/) (class): Pure, GPU-free RGBA8 image comparator using max absolute per-channel error in 0..255 with explicit alpha handling, non-overlapping union masks, and highlighted diff output.
- [`VisualImageOrientation`](/reference/smoke-inspection-visual/visualimageorientation/) (enum): Row ordering of pixels stored in a VisualImageBuffer.
- [`VisualIssue`](/reference/smoke-inspection-visual/visualissue/) (class): Structured issue item following interoperability contract v1.
- [`VisualMaskRectangle`](/reference/smoke-inspection-visual/visualmaskrectangle/) (struct): Explicit rectangular exclusion zone requiring a human-readable justification.
- [`VisualPathRules`](/reference/smoke-inspection-visual/visualpathrules/) (class): Safe path-segment rules matching the interoperability contract v1 directory convention.
- [`VisualPngCodec`](/reference/smoke-inspection-visual/visualpngcodec/) (class): Portable, BCL-only PNG codec reusing PngImageWriter and PngImageDecoder with strict structural, CRC-32, IEND, and trailing-byte validation.
- [`VisualReferenceMetadata`](/reference/smoke-inspection-visual/visualreferencemetadata/) (class): Reference image metadata recorded in visual.json.
- [`VisualReferenceStore`](/reference/smoke-inspection-visual/visualreferencestore/) (class): Separates visual reference PNGs by configuration and requires explicit promotion.
- [`VisualReportDocument`](/reference/smoke-inspection-visual/visualreportdocument/) (class): Interoperability contract v1 report document written to visual.json.
- [`VisualReportWriter`](/reference/smoke-inspection-visual/visualreportwriter/) (class): Reflection-free UTF-8 JSON writer for VisualReportDocument.
- [`VisualTemporalStabilizationInfo`](/reference/smoke-inspection-visual/visualtemporalstabilizationinfo/) (class): Temporal rendering settings recorded alongside visual captures for repeatability audits.
