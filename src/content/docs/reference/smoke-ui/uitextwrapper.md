---
title: "UITextWrapper"
description: "Allocation-free MSDF word wrapper splitting text into UITextLineSlice ranges."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.UI`](/reference/smoke-ui/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/UI/UITextWrapper.cs)

Allocation-free MSDF word wrapper splitting text into [`UITextLineSlice`](/reference/smoke-ui/uitextlineslice/) ranges.

```csharp
public static class UITextWrapper
```

## Methods

### Wrap(ReadOnlySpan&lt;char>, float, float, MsdfFontMetricsTable, Span&lt;UITextLineSlice>)

```csharp
public static int Wrap(ReadOnlySpan<char> text, float maxWidth, float fontSize, MsdfFontMetricsTable metrics, Span<UITextLineSlice> outputLines)
```

Wraps `text` to fit within `maxWidth` pixels at `fontSize`, honoring explicit `\n` line breaks and writing into `outputLines`.

## Related types

[`MsdfFontMetricsTable`](/reference/smoke-graphics-abstractions/msdffontmetricstable/), [`UITextLineSlice`](/reference/smoke-ui/uitextlineslice/)
