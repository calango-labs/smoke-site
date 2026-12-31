---
title: "SensoryBroadcast.EvaluateReceiver<TReceiver, TStimulus>"
description: "Public delegate in Smoke.Perception."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Perception/SensoryContracts.cs)

```csharp
public delegate bool SensoryBroadcast.EvaluateReceiver<TReceiver, TStimulus>(ref TReceiver receiver, in TStimulus stimulus)
```

## Constructors

```csharp
public EvaluateReceiver(object @object, nint method)
```

## Methods

```csharp
public virtual bool Invoke(ref TReceiver receiver, in TStimulus stimulus)
public virtual IAsyncResult BeginInvoke(ref TReceiver receiver, in TStimulus stimulus, AsyncCallback callback, object @object)
public virtual bool EndInvoke(ref TReceiver receiver, in TStimulus stimulus, IAsyncResult result)
```
