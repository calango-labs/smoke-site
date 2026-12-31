---
title: "KeyTangents"
description: "How KeyCurve picks the slope of the curve at each key."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/KeyCurve.cs)

How [`KeyCurve`](/reference/smoke-animation/keycurve/) picks the slope of the curve at each key.

```csharp
public enum KeyTangents : byte
```

## Values

- `Cardinal = 0`: Non-uniform Catmull-Rom: the slope at a key is the chord between its neighbours, so a smooth path flows through every key. It can overshoot a key a little between two keys.
- `Monotone = 1`: Fritsch-Carlson monotone slopes: a value never overshoots its keys and a key that is a local extreme or sits between equal keys is a stop (zero slope). Use it for angles and weights, where a hold must stay a hold.
