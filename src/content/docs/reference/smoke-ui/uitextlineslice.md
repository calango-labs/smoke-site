---
title: "UITextLineSlice"
description: "Zero-allocation wrapped line slice referencing a source ReadOnlySpan of characters."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UITextWrapper.cs)

Zero-allocation wrapped line slice referencing a source `ReadOnlySpan` of characters.

```csharp
public readonly struct UITextLineSlice : IEquatable<UITextLineSlice>
```

## Constructors

### UITextLineSlice(int, int, float)

```csharp
public UITextLineSlice(int Start, int Length, float Width)
```

Zero-allocation wrapped line slice referencing a source `ReadOnlySpan` of characters.

## Properties

```csharp
public int Start { get; init; }
public int Length { get; init; }
public float Width { get; init; }
```

## Operators

```csharp
public static bool operator !=(UITextLineSlice left, UITextLineSlice right)
public static bool operator ==(UITextLineSlice left, UITextLineSlice right)
```
