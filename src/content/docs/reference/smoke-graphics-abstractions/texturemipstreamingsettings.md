---
title: "TextureMipStreamingSettings"
description: "Hard-VRAM-ceiling dynamic mip-streaming policy paired with Vulkan Host Image Copy and staging uploads."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Hard-VRAM-ceiling dynamic mip-streaming policy paired with Vulkan Host Image Copy and staging uploads.

```csharp
public readonly struct TextureMipStreamingSettings : IEquatable<TextureMipStreamingSettings>
```

## Constructors

```csharp
public TextureMipStreamingSettings()
```

## Properties

### UseDriverMemoryBudget

```csharp
public bool UseDriverMemoryBudget { get; init; }
```

When true and the graphics backend reports live device-local VRAM usage and budget, tightens the effective streaming ceiling so total VRAM usage stays within [`TextureMipStreamingSettings.DriverBudgetHeadroomFraction`](/reference/smoke-graphics-abstractions/texturemipstreamingsettings/) of the driver budget.

### DriverBudgetHeadroomFraction

```csharp
public float DriverBudgetHeadroomFraction { get; init; }
```

Fraction of driver-reported device-local VRAM budget to target as a ceiling (in (0, 1\]).

Signatures without a description:

```csharp
public bool Enabled { get; init; }
public ulong VramBudgetBytes { get; init; }
public int MaxUploadsPerFrame { get; init; }
public ulong MaxUploadBytesPerFrame { get; init; }
public int MinResidentTailDimension { get; init; }
public int HysteresisFrames { get; init; }
public static TextureMipStreamingSettings Disabled { get; }
public static TextureMipStreamingSettings Default { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(TextureMipStreamingSettings left, TextureMipStreamingSettings right)
public static bool operator ==(TextureMipStreamingSettings left, TextureMipStreamingSettings right)
```
