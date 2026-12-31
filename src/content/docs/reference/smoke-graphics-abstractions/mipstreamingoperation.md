---
title: "MipStreamingOperation"
description: "Single scheduled mip-residency transition for one tracked texture slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/TextureMipStreaming.cs)

Single scheduled mip-residency transition for one tracked texture slot.

```csharp
public readonly struct MipStreamingOperation : IEquatable<MipStreamingOperation>
```

## Constructors

### MipStreamingOperation(int, MipStreamingAction, int, int, ulong)

```csharp
public MipStreamingOperation(int SlotId, MipStreamingAction Action, int TargetTopMip, int PreviousTopMip, ulong DeltaBytes)
```

Single scheduled mip-residency transition for one tracked texture slot.

## Properties

```csharp
public int SlotId { get; init; }
public MipStreamingAction Action { get; init; }
public int TargetTopMip { get; init; }
public int PreviousTopMip { get; init; }
public ulong DeltaBytes { get; init; }
```

## Operators

```csharp
public static bool operator !=(MipStreamingOperation left, MipStreamingOperation right)
public static bool operator ==(MipStreamingOperation left, MipStreamingOperation right)
```

## Related types

[`MipStreamingAction`](/reference/smoke-graphics-abstractions/mipstreamingaction/)
