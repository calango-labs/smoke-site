---
title: "GraphicsDeviceInfo"
description: "Stable, API-independent information about a graphics adapter."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsDeviceInfo.cs)

Stable, API-independent information about a graphics adapter.

```csharp
public sealed record GraphicsDeviceInfo : IEquatable<GraphicsDeviceInfo>
```

## Constructors

### GraphicsDeviceInfo(string, string, bool)

```csharp
public GraphicsDeviceInfo(string Name, string ApiVersion, bool IsDiscrete)
```

Stable, API-independent information about a graphics adapter.

## Properties

```csharp
public string Name { get; init; }
public string ApiVersion { get; init; }
public bool IsDiscrete { get; init; }
public uint VendorId { get; init; }
public uint DeviceId { get; init; }
public uint DriverVersion { get; init; }
public GraphicsHardwareCapabilities? Capabilities { get; init; }
```

## Operators

```csharp
public static bool operator !=(GraphicsDeviceInfo? left, GraphicsDeviceInfo? right)
public static bool operator ==(GraphicsDeviceInfo? left, GraphicsDeviceInfo? right)
```

## Related types

[`GraphicsHardwareCapabilities`](/reference/smoke-graphics-abstractions/graphicshardwarecapabilities/)
