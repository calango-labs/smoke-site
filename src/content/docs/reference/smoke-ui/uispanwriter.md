---
title: "UISpanWriter"
description: "Allocation-free character buffer builder for HUD readouts, counters, and localized labels."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UISpanWriter.cs)

Allocation-free character buffer builder for HUD readouts, counters, and localized labels. Eliminates repetitive manual `CopyTo`/`TryFormat` index tracking across UI panels.

```csharp
public ref struct UISpanWriter
```

## Constructors

```csharp
public UISpanWriter(Span<char> buffer)
```

## Properties

```csharp
public readonly int Length { get; }
public readonly ReadOnlySpan<char> WrittenSpan { get; }
```

## Methods

```csharp
public void Clear()
public void Append(char c)
public void Append(scoped ReadOnlySpan<char> text)
public void AppendInt(int value, scoped ReadOnlySpan<char> format = default)
public void AppendFloat(float value, scoped ReadOnlySpan<char> format = default, bool decimalComma = false)
public void AppendDouble(double value, scoped ReadOnlySpan<char> format = default, bool decimalComma = false)
public void AppendPercent(int wholePercent)
public void AppendMassKg(float massKg, bool decimalComma = true)
public void AppendTemperatureCelsius(float celsius, bool decimalComma = true)
```
