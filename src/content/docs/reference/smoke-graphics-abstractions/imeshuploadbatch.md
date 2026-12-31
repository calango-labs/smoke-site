---
title: "IMeshUploadBatch"
description: "Optional renderer-thread grouping of mesh additions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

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
