---
title: "MeshVertex"
description: "A packed position, linear RGB vertex color, object-space normal, texture coordinate and tangent."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/MeshData.cs)

A packed position, linear RGB vertex color, object-space normal, texture coordinate and tangent.

```csharp
public readonly struct MeshVertex
```

## Constructors

```csharp
public MeshVertex(float x, float y, float z, float r, float g, float b, float nx = 0, float ny = 1, float nz = 0, float u = 0, float v = 0, float tx = 0, float ty = 0, float tz = 0, float tw = 1)
```

## Fields

```csharp
public readonly float X
public readonly float Y
public readonly float Z
public readonly float R
public readonly float G
public readonly float B
public readonly float NX
public readonly float NY
public readonly float NZ
public readonly float U
public readonly float V
public readonly float TX
public readonly float TY
public readonly float TZ
public readonly float TW
```
