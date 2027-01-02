---
title: Build a scene
description: Create entities from primitive shapes, move them, hide them and reuse them.
---

[`GameScene`](/reference/smoke-hosting/gamescene/) holds everything the engine draws for you. You fill it in `Load` and keep the returned [`Entity`](/reference/smoke-hosting/entity/) handles to move or hide objects later.

## Example

A turret fires a ball at a time from a pool of eight entities.

```csharp
using Smoke;
using Smoke.Hosting;
using System.Numerics;

await Game.RunAsync<Turret>();

sealed class Turret : Game
{
    private const float Speed = 12, Range = 20, Interval = .5f;
    private readonly Entity[] _balls = new Entity[8];
    private float _untilShot;

    protected override void Load()
    {
        Scene.Add(Primitives.Box(new(30, .5f, 60)), new(0, -.25f, 0), new(.2f, .25f, .2f));

        var turret = Scene.Add(Primitives.Cube(), new(0, .5f, 0), new(.3f, .3f, .4f));
        Scene.Attach(turret, Primitives.Box(new(.3f, .3f, 1.2f)), new(0, .3f, -.8f), new(.8f, .5f, .1f));
        Camera.Follow(turret);

        for (int i = 0; i < _balls.Length; i++)
        {
            _balls[i] = Scene.Add(Primitives.Sphere(.15f), color: new(1, .8f, .2f));
            _balls[i].Visible = false;
        }
    }

    protected override void Update(float deltaTime)
    {
        _untilShot -= deltaTime;
        for (int i = 0; i < _balls.Length; i++)
        {
            ref var ball = ref _balls[i];
            if (ball.Visible)
            {
                ball.Position -= Vector3.UnitZ * (Speed * deltaTime);
                ball.Visible = ball.Position.Z > -Range;
            }
            else if (_untilShot <= 0)
            {
                ball.Position = new(0, .8f, -1.5f);
                ball.ResetMotion();
                ball.Visible = true;
                _untilShot = Interval;
            }
        }
    }
}
```

## Units and axes

- One unit is one metre. Y points up. Forward is negative Z.
- A box takes its full size on each axis. A sphere takes its radius. Both have their origin at the centre, so a box of height 1 stands on the ground at Y = 0.5.
- A colour is a `Vector3` with each channel from 0 to 1. Without a colour, the shape is white.

## Entities

- `Scene.Add` returns a handle. Copies of the handle refer to the same object.
- Change `Position`, `Orientation`, `Scale` and `Visible` after loading. The scene normalizes the rotation quaternion. Each scale axis must be finite and positive. Scale multiplies the visual scale and the attachment offsets.
- Call `ResetMotion()` after a teleport or respawn.
- `Scene.Attach` adds more shapes to an entity. They move and hide with it, and their offset is relative to the entity. An attached shape has no handle of its own.
- To move many entities at once, pass two spans to `Scene.SetPositions`.
- All boxes share one mesh and all spheres share another. For [textured models](/guides/models/), reuse the same visual to share a batch.

## Common mistakes

- Calling `Scene.Add` or `Scene.Attach` after `Load`. Both throw `InvalidOperationException`. Create a pool in `Load`, as the example does.
- Using a colour above 1 to make an object glow. The call throws `ArgumentOutOfRangeException`.
- Expecting a hidden entity to stop taking part in your rules. `Visible` affects drawing only, so check it in your own code.
- Using a default `Entity` that was never assigned. Check `IsValid` when a handle is optional.

## Check it

```csharp
using Smoke;
using Smoke.Hosting;
using Smoke.Testing;
using System.Numerics;
using Xunit;

public class LiftTests
{
    [Fact]
    public async Task RisesOneMetrePerSecond()
    {
        await using var session = await GameTestSession<Lift>.CreateAsync(() => new Lift());
        session.AdvanceBy(2);
        Assert.InRange(session.Game.Platform.Position.Y, 1.99f, 2.01f);
    }
}

public sealed class Lift : Game
{
    public Entity Platform;
    protected override void Load() => Platform = Scene.Add(Primitives.Box(new(2, .2f, 2)));
    protected override void Update(float deltaTime) => Platform.Position += Vector3.UnitY * deltaTime;
}
```

## Limits

- An [EntityPool](/reference/smoke-hosting/entitypool/) has a fixed capacity. Create it in `Load` after attaching all prototype parts. `TrySpawn` returns false when all slots are in use.
- You cannot remove an entity. Hide it instead.
- Entities have no parent hierarchy, components or tags. Keep that data in your own classes.
