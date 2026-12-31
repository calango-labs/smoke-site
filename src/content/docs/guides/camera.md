---
title: Control the camera
description: Follow an entity, orbit around it or supply a camera of your own.
---

Every game has a [`FollowCameraController`](/reference/smoke-camera/followcameracontroller/) in its `Camera` property. For anything it does not cover, compute a [`Camera3D`](/reference/smoke-mathematics/camera3d/) and submit it in `Draw`.

## Example

The camera follows the player. The arrow keys orbit around it.

```csharp
using Smoke;
using Smoke.Hosting;
using Smoke.Mathematics;
using Smoke.Platform;
using System.Numerics;

await Game.RunAsync<OrbitGame>();

sealed class OrbitGame : Game
{
    private readonly KeyboardState _keys = new();
    private Entity _player;

    protected override void Load()
    {
        Scene.Add(Primitives.Box(new(40, .5f, 40)), new(0, -.75f, 0), new(.2f, .3f, .25f));
        _player = Scene.Add(Primitives.Cube(), color: new(0, .8f, 1));

        Camera.Follow(_player);
        Camera.TargetOffset = new(0, .5f, 0);
        Camera.Distance = 6;
    }

    protected override bool HandleInput(in InputEvent input)
    {
        _keys.Process(input);
        return false;
    }

    protected override void Update(float deltaTime)
    {
        float turn = 1.8f * deltaTime;
        Camera.Yaw -= turn * _keys.Axis(KeyCode.Right, KeyCode.Left);
        Camera.Pitch = Math.Clamp(Camera.Pitch + turn * _keys.Axis(KeyCode.Up, KeyCode.Down), -1.2f, .2f);

        Vector2 ground = Camera3D.ProjectGroundMovement(new(Movement.X, -Movement.Z), Camera.Yaw);
        _player.Position += new Vector3(ground.X, 0, ground.Y) * (6 * deltaTime);
        _keys.EndFrame();
    }
}
```

## Settings of the default camera

| Property | Default | Meaning |
| --- | --- | --- |
| `Distance` | 7 | Metres from the target point to the camera |
| `Pitch` | -0.35 | Radians. Negative looks down |
| `Yaw` | 0 | Radians. Zero looks toward negative Z |
| `TargetOffset` | zero | Offset in metres added to the entity position |
| `DefaultVerticalFovRadians` | π / 3 | Vertical field of view |

The default camera draws from 0.1 to 500 metres. Setting `Pitch` or `Distance` directly skips the `MinPitch`, `MaxPitch`, `MinDistance` and `MaxDistance` limits. `ApplyLookDelta` and `ApplyZoomDelta` respect them.

## Supply your own camera

The engine submits the default camera first and then calls `Draw`. A `SetCamera` call in `Draw` replaces it for that frame.

```csharp
using Smoke;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;
using Smoke.Mathematics;
using System.Numerics;

sealed class TopDown : Game
{
    private Entity _player;

    protected override void Load() => _player = Scene.Add(Primitives.Cube());

    protected override void Update(float deltaTime) => _player.Position += Movement * (6 * deltaTime);

    protected override void Draw(IViewportRenderer renderer)
    {
        Vector3 target = _player.Position;
        renderer.SetCamera(new Camera3D(target + new Vector3(0, 18, 6), target, Vector3.UnitY, MathF.PI / 4, .1f, 200));
    }
}
```

For an orbit camera with shoulder offset or collision, derive from [`ThirdPersonCameraBase`](/reference/smoke-camera/thirdpersoncamerabase/) and override `ResolveCollisionDistance`. The [Third Person sample](/start/samples/) sweeps a sphere through the physics world to keep the camera out of walls.

## Common mistakes

- Moving the player along world axes while the camera can turn. Rotate the input with `Camera3D.ProjectGroundMovement`, as the first example does.
- Passing an `up` vector parallel to the view direction, such as a camera that looks straight down with `Vector3.UnitY`. Move the camera slightly aside or use another up vector.
- Changing the camera state in `Draw`. `Draw` runs once per frame at a variable rate. Update the state in `Update` or `OnLateUpdate` and only submit it in `Draw`.
- Expecting the follow camera to avoid walls. It has a fixed distance and no collision.

## Check it

Camera values are plain numbers, so a test can read them without a window.

```csharp
using Smoke.Camera;
using System.Numerics;
using Xunit;

public class CameraTests
{
    [Fact]
    public void LooksTowardNegativeZByDefault()
    {
        var pose = new FollowCameraController { Pitch = 0, Distance = 5 }.ComputePose(Vector3.Zero);
        Assert.Equal(5, pose.Position.Z, 3);
        Assert.Equal(-1, pose.Forward.Z, 3);
    }
}
```
