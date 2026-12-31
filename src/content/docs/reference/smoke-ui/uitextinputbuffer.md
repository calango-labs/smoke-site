---
title: "UITextInputBuffer"
description: "Fixed-capacity, zero-allocation text input editing buffer supporting cursor movement, insertion, backspace, and forward delete."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UITextInputBuffer.cs)

Fixed-capacity, zero-allocation text input editing buffer supporting cursor movement, insertion, backspace, and forward delete.

```csharp
public sealed class UITextInputBuffer
```

## Constructors

```csharp
public UITextInputBuffer(int capacity = 256)
```

## Properties

```csharp
public int Capacity { get; }
public int Length { get; }
public int CursorIndex { get; }
public ReadOnlySpan<char> WrittenSpan { get; }
```

## Methods

```csharp
public void Clear()
public void SetText(ReadOnlySpan<char> text)
public bool TryInsert(char ch)
public bool Backspace()
public bool Delete()
public void MoveCursor(int delta)
public void MoveHome()
public void MoveEnd()
```
