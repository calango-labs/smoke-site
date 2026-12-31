---
title: "SolarPosition"
description: "Solar direction for a time, latitude and declination in world coordinates."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SolarPosition.cs)

Solar direction for a time, latitude and declination in world coordinates.

```csharp
public static class SolarPosition
```

## Methods

### Direction(float, float, float)

```csharp
public static Vector3 Direction(float hours, float latitudeDegrees, float declinationDegrees)
```

Unit vector toward the sun at the given hour (0-24), which may point below the horizon at night.
