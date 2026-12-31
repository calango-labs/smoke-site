---
title: "SensoryBroadcast.EvaluateReceiver<TReceiver, TStimulus>"
description: "Public delegate in Smoke.Perception."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Perception`](/reference/smoke-perception/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Perception/SensoryContracts.cs)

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
