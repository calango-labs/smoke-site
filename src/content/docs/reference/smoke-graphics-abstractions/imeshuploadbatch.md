---
title: "IMeshUploadBatch"
description: "Optional renderer-thread grouping of mesh additions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Optional renderer-thread grouping of mesh additions. End before drawing, replacing or retiring any mesh.

```csharp
public interface IMeshUploadBatch
```

## Methods

### EndMeshUploads()

```csharp
void EndMeshUploads()
```

Completes all uploads in the group. Call in a finally block even when an addition fails.

Signatures without a description:

```csharp
void BeginMeshUploads()
```
