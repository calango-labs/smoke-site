---
title: "FrameReadbackState"
description: "Snapshot of the current opt-in frame readback state reported by an IFrameCapture backend."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Snapshot of the current opt-in frame readback state reported by an [`IFrameCapture`](/reference/smoke-graphics-abstractions/iframecapture/) backend.

```csharp
public readonly struct FrameReadbackState : IEquatable<FrameReadbackState>
```

## Constructors

### FrameReadbackState(bool, bool, bool, bool, bool, ulong, uint, uint, TextureColorSpace)

```csharp
public FrameReadbackState(bool IsSupported, bool IsEnabled, bool IsRequestPending, bool HasSubmittedCapture, bool IsCaptureReady, ulong CapturedPresentedFrame, uint CapturedWidth, uint CapturedHeight, TextureColorSpace CapturedColorSpace = TextureColorSpace.Srgb)
```

Snapshot of the current opt-in frame readback state reported by an [`IFrameCapture`](/reference/smoke-graphics-abstractions/iframecapture/) backend.

## Properties

```csharp
public bool IsSupported { get; init; }
public bool IsEnabled { get; init; }
public bool IsRequestPending { get; init; }
public bool HasSubmittedCapture { get; init; }
public bool IsCaptureReady { get; init; }
public ulong CapturedPresentedFrame { get; init; }
public uint CapturedWidth { get; init; }
public uint CapturedHeight { get; init; }
public TextureColorSpace CapturedColorSpace { get; init; }
```

## Operators

```csharp
public static bool operator !=(FrameReadbackState left, FrameReadbackState right)
public static bool operator ==(FrameReadbackState left, FrameReadbackState right)
```

## Related types

[`TextureColorSpace`](/reference/smoke-graphics-abstractions/texturecolorspace/)
