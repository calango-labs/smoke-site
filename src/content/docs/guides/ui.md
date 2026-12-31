---
title: Draw a HUD and menus
description: Draw bars, text and a clickable pause menu over the scene, and test the state behind them without a window.
---

Override `Draw` to submit 2D content through [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/). Plain rectangles use `SetOverlayRectangles`. Text and widgets go into a [`UIDrawList`](/reference/smoke-graphics-abstractions/uidrawlist/) through [`UICanvas`](/reference/smoke-ui/uicanvas/), and [`UIScreen`](/reference/smoke-ui/uiscreen/) builds menus on top of it.

## Example

The HUD shows a health bar and a crosshair dot. Escape opens a menu for the mouse, or the arrow keys and Enter.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;
using Smoke.Platform;
using Smoke.UI;

await Game.RunAsync<HudGame>();

sealed class PauseMenu(Action resume, Action quit) : UIScreen
{
    protected override UIElement Build() =>
        Panel(Column(
            Heading("Paused"),
            Button("Resume").OnActivate(resume),
            Button("Quit").OnActivate(quit)
        ).Spacing(8)).Padding(16).Width(360).Anchor(UIAnchor.Center);
}

sealed class HudGame : Game
{
    private readonly UIDrawList _list = new();
    private readonly MsdfFontAtlasSet _fonts = MsdfFontAtlasSet.CreateMonospaceFallback();
    private readonly ViewportOverlayRectangle[] _dot = new ViewportOverlayRectangle[1];
    private PauseMenu _menu = null!;
    private bool _paused;
    private float _health = 1;

    protected override void Load()
    {
        Scene.Add(Primitives.Cube(), color: new(0, .85f, 1));
        _menu = new PauseMenu(() => _paused = false, () => Window.Close());
    }

    protected override void Update(float deltaTime)
    {
        if (!_paused) _health = MathF.Max(0, _health - 0.01f * deltaTime);
    }

    // Lay out in a space 1080 units tall. Returns drawable pixels per unit.
    private float LayoutMenu(int width, int height)
    {
        var virtualWidth = UIVirtualSpace.GetVirtualWidth((uint)width, (uint)height);
        _menu.Layout(new UIRect(0, 0, virtualWidth, UIVirtualSpace.VirtualHeight), _fonts);
        return UIVirtualSpace.GetVirtualScale((uint)height);
    }

    protected override bool HandleInput(in InputEvent input)
    {
        if (input is { Kind: InputEventKind.Key, IsDown: true, Key: KeyCode.Escape })
        {
            if (!input.IsRepeat) _paused = !_paused;
            _menu.ResetFocus();
            return true; // Escape would otherwise close the window.
        }
        if (!_paused) return false;

        var scale = LayoutMenu(Window.FramebufferWidth, Window.FramebufferHeight);
        var pointer = new Vector2(input.X, input.Y) / scale;
        if (input.Kind == InputEventKind.MousePosition) _menu.PointerMove(pointer);
        if (input is { Kind: InputEventKind.MouseButton, Code: 0 })
        {
            if (input.IsDown) _menu.PointerDown(pointer);
            else _menu.PointerUp(pointer);
        }
        if (input is { Kind: InputEventKind.Key, IsDown: true })
        {
            if (input.Key == KeyCode.Up) _menu.MoveFocus(-1);
            if (input.Key == KeyCode.Down) _menu.MoveFocus(1);
            if (input.Key == KeyCode.Enter && !input.IsRepeat) _menu.Activate();
        }
        return true;
    }

    protected override void ConfigureRenderer(IViewportRenderer renderer) =>
        renderer.SetUIFontAtlases(_fonts);

    protected override void Draw(IViewportRenderer renderer)
    {
        var center = new Vector2(renderer.Width, renderer.Height) / 2;
        _dot[0] = new(new Vector4(center.X - 2, center.Y - 2, 4, 4), Vector4.One);
        renderer.SetOverlayRectangles(_dot);

        _list.Begin(); // Discard last frame.
        var canvas = new UICanvas(_list, _fonts);
        canvas.DrawProgressBar(new UIRect(32, 32, 320, 20), _health);
        var text = canvas.GetScratchSpan();
        (_health * 100).TryFormat(text, out var length, "0");
        canvas.DrawText(FontRole.AnalogTabularNumber, text[..length], new(364, 30), 24, canvas.Theme.TextPrimary);

        var scale = LayoutMenu((int)renderer.Width, (int)renderer.Height);
        if (_paused) _menu.Draw(canvas);
        _list.ScaleSince(0, 0, scale);
        renderer.SetUIDrawList(_list);
    }
}
```

## Coordinates and submission

- The origin is the top left, +X goes right and +Y goes down. `renderer.Width` and `renderer.Height` are drawable pixels, the same units as mouse events.
- A [`ViewportOverlayRectangle`](/reference/smoke-graphics-abstractions/viewportoverlayrectangle/) holds X, Y, width and height in pixels, and a linear RGBA color from 0 to 1.
- [`UIRect`](/reference/smoke-ui/uirect/) is also X, Y, width and height. [`UIColorRgba`](/reference/smoke-graphics-abstractions/uicolorrgba/) takes sRGB bytes.
- The renderer draws the UI draw list above the overlay rectangles. It holds one of each, so a second call replaces the first.
- The submitted content stays on screen. Call the setter again after you change the array or list, and pass `default` or `null` to clear.
- The HUD does not scale by itself. Lay out from the current size in every `Draw`, or use `UIVirtualSpace` with `ScaleSince` as the example does, so the HUD keeps its proportions after a resize.

`Draw` runs on the renderer thread once per rendered frame. `Update` and `HandleInput` run on that same thread, so HUD state needs no lock. `Load` runs on a worker thread and has no renderer.

## Text and themes

`UICanvas` needs an [`MsdfFontAtlasSet`](/reference/smoke-graphics-abstractions/msdffontatlasset/) for glyph metrics. `CreateMonospaceFallback()` generates one in memory, so text works with no asset file. Pass the same set to `SetUIFontAtlases`.

To use your own fonts, call `LoadFontSet(directory)` on [`MsdfAssetLoader`](/reference/smoke-assets/msdfassetloader/) in `Smoke.Assets`. Each role reads a `.png` atlas plus `.msdf.bin` or `.json` metrics named `oswald`, `ibm-plex-sans`, `ibm-plex-mono` or `hud-icons`. A missing role silently uses the fallback.

Text position is the top left of the line, and the font size is in the same units as the layout. `UICanvas` is a `ref struct`: create it inside `Draw` and do not store it. Change colors with a [`UITheme`](/reference/smoke-ui/uitheme/), for example `new UITheme { ProgressFill = new(200, 60, 40) }`, passed to the `UICanvas` constructor.

A draw list holds 4096 glyphs and 512 panels by default, and drops what does not fit. Set larger values in its constructor.

## Menus

`UIScreen` calls `Build` once, on the first `Layout`. It does not read input: you forward the pointer, focus moves and activation, as the example does. Call `Layout` before you handle input or draw. To change a label later, keep the `UILabel` or `UIButton` that `Build` creates and call `SetText`.

## Common mistakes

- Drawing from `Update` or `Load`. Keep state there and submit it in `Draw`.
- Skipping `_list.Begin()`. Quads pile up until the list is full.
- Passing raw mouse coordinates to a screen laid out in virtual units. Divide by the scale.
- Using `Window.Width` for layout. Use `renderer.Width` or `Window.FramebufferWidth`, which are pixels.
- Forgetting that `Update` keeps running while your menu is open. Stop the simulation with your own flag.

## Check it

`GameTestSession` does not call `ConfigureRenderer` or `Draw`, so it cannot check what appears on screen. Test the state behind the HUD: health, the open menu and what input does to them. Keep that logic out of `Draw`. You can also lay out a `UIScreen` and click its bounds with no window. See [testing](/guides/testing/) for driving a whole game.

```csharp
using System.Numerics;
using Smoke.UI;
using Xunit;

sealed class OneButton : UIScreen
{
    public UIButton Start;
    public int Clicks;

    protected override UIElement Build() =>
        Panel(Start = Button("Start").OnActivate(() => Clicks++)).Width(300).Anchor(UIAnchor.Center);
}

public sealed class MenuTests
{
    [Fact]
    public void ClickActivatesTheButton()
    {
        var screen = new OneButton();
        screen.Layout(new UIRect(0, 0, 1920, 1080));
        screen.PointerDown(screen.Start.Bounds.Center);
        screen.PointerUp(screen.Start.Bounds.Center);
        Assert.Equal(1, screen.Clicks);
    }
}
```

## Limits

- The fallback font is a generated stroke font covering codepoints below 256. The en dash and em dash map to a hyphen, and other characters use a substitute glyph.
- A pixel check of the HUD needs a real window.
