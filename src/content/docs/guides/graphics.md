---
title: Set light, sky and quality
description: Configure the sun, atmosphere, post-processing and quality presets, and draw rotated meshes.
---

The renderer is available as [`IViewportRenderer`](/reference/smoke-graphics-abstractions/iviewportrenderer/) in `ConfigureRenderer` and `Draw`. Everything else about quality goes through [`GraphicsOptions`](/reference/smoke/graphicsoptions/) and `SetGraphicsQuality`.

## Example

```csharp
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;
using System.Numerics;

await Game.RunAsync<Sunset>(options =>
{
    options.Graphics.DefaultPreset = GraphicsQualityLevel.High;
    options.Graphics.AutoDetectPreset = true;
});

sealed class Sunset : Game
{
    protected override void Load()
    {
        Scene.Add(Primitives.Box(new(60, .5f, 60)), new(0, -.25f, 0), new(.35f, .3f, .22f));
        for (int i = 0; i < 6; i++)
            Scene.Add(Primitives.Box(new(1, 2 + i, 1)), new(i * 3 - 7.5f, 1 + i * .5f, -8), new(.7f, .6f, .5f));
    }

    protected override void ConfigureRenderer(IViewportRenderer renderer)
    {
        renderer.Light = new DirectionalLight(new Vector3(-.6f, .35f, .4f), new Vector3(1, .72f, .45f), 2.2f);
        renderer.Atmosphere = new ViewportAtmosphere(
            horizonColor: new(.95f, .55f, .35f), zenithColor: new(.16f, .22f, .45f),
            fogStart: 30, fogEnd: 160,
            skyAmbientColor: new(.45f, .42f, .55f), groundAmbientColor: new(.25f, .18f, .15f),
            toneMappingEnabled: true);
        renderer.BloomEnabled = true;
    }

    protected override void Update(float deltaTime) { }
}
```

## Light and sky

- The direction of a [`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/) points from the ground to the sun, so its Y is positive during the day.
- Atmosphere colours are linear and each channel lies from 0 to 1. `fogEnd` must be greater than `fogStart`, and both are in metres.
- [`EnvironmentLightingPreset`](/reference/smoke-graphics-abstractions/environmentlightingpreset/) contains ready pairs of light and atmosphere, such as `GoldenHour` and `NightGloom`.
- `SetLocalLights` takes point lights and spotlights. Create them with `LocalLight.Point` and `LocalLight.Spot`.

## Quality presets

- The levels are `Low`, `Medium`, `High` and `Ultra`. A game starts at `High` unless you change `DefaultPreset`.
- `AutoDetectPreset` picks a level from the graphics card and replaces `DefaultPreset`. `InitialSettings` takes precedence over both.
- Call `SetGraphicsQuality` from any thread, for example from a settings menu. The change applies before the next draw.
- The preset is applied before `ConfigureRenderer`, so values you set there win. A later `SetGraphicsQuality` applies the preset again and can overwrite them.
- `options.Graphics.Lock` keeps one group, such as shadows, within a range whatever the player selects.

## Draw a rotated mesh

Set `Entity.Orientation` to rotate a scene entity. This example shows how to manage a mesh batch directly when you need control over individual instances.

```csharp
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;
using System.Numerics;

sealed class SpinningBox : Game
{
    private readonly ViewportMeshInstance[] _instances = [new(new Vector3(0, 1, 0), Quaternion.Identity, Vector3.One)];
    private MeshBatchHandle _batch;
    private float _angle;

    protected override void Load() =>
        Scene.Add(Primitives.Box(new(10, .5f, 10)), new(0, -.25f, 0), new(.3f, .3f, .35f));

    protected override void ConfigureRenderer(IViewportRenderer renderer) =>
        _batch = renderer.AddMeshBatch(Primitives.Cube().Mesh, _instances);

    protected override void Update(float deltaTime) => _angle += deltaTime;

    protected override void Draw(IViewportRenderer renderer) =>
        renderer.SetMeshBatchInstance(_batch, 0,
            _instances[0] with { Orientation = Quaternion.CreateFromAxisAngle(Vector3.UnitY, _angle) });
}
```

## Common mistakes

- Keeping the renderer in a field and calling it from `Update` or a task. Call it only in `ConfigureRenderer` and `Draw`.
- Assuming every feature exists on each renderer. Many members of [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/) have a default that ignores the value, and optional features such as clouds use a separate interface. Test with `if (renderer is IVolumetricCloudRenderer sky)`.
- Setting quality values once in `ConfigureRenderer` and then offering a quality menu. Use locks or `Map` in `options.Graphics` so that your choice survives a change of preset.

## Check it

`ConfigureRenderer` and `Draw` do not run in a headless session. Test the state that they read, such as `_angle`, and look at the result in a window.

An agent that can read images can capture a frame. Enable readback, request it in one frame and save it in the next. This game saves its 100th frame and closes.

```csharp
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;

sealed class Capture : Game
{
    private int _frame;

    protected override void Load() => Scene.Add(Primitives.Cube(), color: new(1, .5f, .1f));
    protected override void Update(float deltaTime) { }

    protected override void ConfigureRenderer(IViewportRenderer renderer) => renderer.FrameReadbackEnabled = true;

    protected override void Draw(IViewportRenderer renderer)
    {
        _frame++;
        if (_frame == 99) renderer.RequestFrameReadback();
        if (_frame != 100) return;
        renderer.SaveScreenshot(Path.GetFullPath("frame.png"));
        Window.Close();
    }
}
```

## Limits

- Smoke draws 3D scenes. Its 2D drawing serves HUDs and menus only.
- The renderer needs Vulkan 1.3 or newer. There is no Direct3D, OpenGL or browser backend.
