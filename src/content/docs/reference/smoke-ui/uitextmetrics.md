---
title: "UITextMetrics"
description: "Shared, allocation-free MSDF text measurement and truncation utilities."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/UI/UITextMetrics.cs)

Shared, allocation-free MSDF text measurement and truncation utilities.

```csharp
public static class UITextMetrics
```

## Methods

```csharp
public static float Measure(ReadOnlySpan<char> text, float fontSize, MsdfFontMetricsTable metrics)
public static ReadOnlySpan<char> TruncateToFit(ReadOnlySpan<char> text, float maxWidth, float fontSize, MsdfFontMetricsTable metrics, Span<char> scratch)
```

## Related types

[`MsdfFontMetricsTable`](/reference/smoke-graphics-abstractions/msdffontmetricstable/)
