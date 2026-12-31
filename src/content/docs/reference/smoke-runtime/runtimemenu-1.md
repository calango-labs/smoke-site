---
title: "RuntimeMenu<TAction>"
description: "Hosts one stack of modal menu pages on the runtime thread."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Runtime/RuntimeMenu.cs)

Hosts one stack of modal menu pages on the runtime thread.

```csharp
public sealed class RuntimeMenu<TAction> where TAction : struct, Enum
```

## Constructors

```csharp
public RuntimeMenu()
```

## Properties

```csharp
public RuntimeMenuPage<TAction>? ActivePage { get; }
public bool IsOpen { get; }
```

## Methods

### Open(RuntimeMenuPage&lt;TAction>)

```csharp
public void Open(RuntimeMenuPage<TAction> page)
```

Opens a root page with its first item selected.

### Push(RuntimeMenuPage&lt;TAction>)

```csharp
public void Push(RuntimeMenuPage<TAction> page)
```

Opens a child page and preserves the current page's selection.

### GoBack()

```csharp
public bool GoBack()
```

Returns to the previous page and restores its selection, if there is one.

### Close()

```csharp
public void Close()
```

Closes all pages. The next [`RuntimeMenu.Draw`](/reference/smoke-runtime/runtimemenu-1/) clears the overlay.

### ProcessInput(in InputEvent, out TAction?)

```csharp
public bool ProcessInput(in InputEvent input, out TAction? action)
```

Consumes input while the menu is open. Cancel pops a child page or emits the root's escape action.

### Draw(IViewportRenderer, uint, uint)

```csharp
public void Draw(IViewportRenderer renderer, uint width, uint height)
```

Submits the active page or clears a previously submitted overlay.

## Related types

[`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/), [`InputEvent`](/reference/smoke-platform/inputevent/)
