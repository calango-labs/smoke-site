---
title: "MeshVertex"
description: "A packed position, linear RGB vertex color, object-space normal, texture coordinate and tangent."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/MeshData.cs)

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
