---
title: "UIInspectionProvider"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class UIInspectionProvider
```

## Methods

### FromElement(string, string, UIElement, string?, float, MsdfFontAtlasSet?, FontRole, float, UIRect?, bool, bool, bool, bool, bool)

```csharp
public static UIElementInspection FromElement(string id, string kind, UIElement element, string? text = null, float fontSize = 16, MsdfFontAtlasSet? fonts = null, FontRole fontRole = FontRole.FieldReportBody, float horizontalPadding = 0, UIRect? clipBounds = null, bool visible = true, bool isScrollContainer = false, bool allowsWrapping = false, bool hasEllipsis = false, bool intentionalOverlap = false)
```

Captures a resolved [`UIElement`](/reference/smoke-ui/uielement/) from an already laid-out [`UIScreen`](/reference/smoke-ui/uiscreen/).

Signatures without a description:

```csharp
public static UISubsystemInspection Unavailable(string reason)
public static UISubsystemInspection Capture(UIRect viewport, float dpiScale, IReadOnlyList<UIElementInspection> elements)
```

## Related types

[`FontRole`](/reference/smoke-graphics-abstractions/fontrole/), [`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/), [`UIElementInspection`](/reference/smoke-inspection/uielementinspection/), [`UISubsystemInspection`](/reference/smoke-inspection/uisubsysteminspection/), [`UIElement`](/reference/smoke-ui/uielement/), [`UIRect`](/reference/smoke-ui/uirect/)
