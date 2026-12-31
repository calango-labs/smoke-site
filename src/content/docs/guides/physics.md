---
title: Add physics and a character
description: Simulate bodies, walk a character through static geometry, query the world and verify it headless.
---

[`PhysicsWorld`](/reference/smoke-physics/physicsworld/) simulates static colliders and dynamic bodies. [`CharacterController`](/reference/smoke-physics/charactercontroller/) moves an upright capsule through that world, and you copy the results to scene [entities](/reference/smoke-hosting/entity/) after each step.

## Example

WASD walks, Space jumps and R restarts.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Hosting;
using Smoke.Physics;
using Smoke.Platform;

await Game.RunAsync<BallYard>();
sealed class BallYard : Game
{
    private static readonly Vector3 BallStart = new(0, 3, -2);
    private PhysicsWorld _world = null!;
    private CharacterController _character = null!;
    private PhysicsBodyId _ball;
    private Entity _player, _ballEntity;
    private bool _jump;

    protected override void Load()
    {
        _world = new PhysicsWorld(new Vector3(0, -9.81f, 0));
        AddBlock(new(20, 1, 20), new(0, -0.5f, 0));   // floor, top at y = 0
        AddBlock(new(2, 0.25f, 2), new(3, 0.125f, 0)); // low enough to step onto
        _character = new CharacterController(_world,
            new CharacterControllerSettings { PushForce = 200 }, Vector3.Zero);
        _ball = _world.AddDynamicSphere(0.4f, BallStart, mass: 5);
        _player = Scene.Add(Primitives.Box(new(0.7f, 1.8f, 0.7f)), color: new(0.1f, 0.7f, 0.6f));
        _ballEntity = Scene.Add(Primitives.Sphere(0.4f), color: new(0.9f, 0.5f, 0.1f));
    }

    private void AddBlock(Vector3 size, Vector3 center)
    {
        _world.AddStaticBox(size, center);
        Scene.Add(Primitives.Box(size), center, new Vector3(0.3f, 0.35f, 0.4f));
    }

    protected override bool HandleInput(in InputEvent input)
    {
        if (input.Kind != InputEventKind.Key || input.Key != KeyCode.Space || !input.IsDown || input.IsRepeat)
            return false;
        _jump = true;
        return true;
    }

    protected override void Update(float deltaTime)
    {
        var velocity = new Vector2(Movement.X, Movement.Z) * 4; // world X and Z, m/s
        _character.Step(new CharacterInput(velocity, _jump), deltaTime); // characters first
        _jump = false;
        _world.Step(deltaTime); // then the world
        // State.Position is the feet. The box mesh is centred on its entity.
        _player.Position = _character.State.Position + new Vector3(0, _character.Height / 2, 0);
        _ballEntity.Position = _world.GetBodyState(_ball).Position;
    }

    protected override void Restart()
    {
        _character.Teleport(Vector3.Zero);
        _world.SetBodyPose(_ball, BallStart, Quaternion.Identity, resetVelocity: true);
    }

    protected override void Unload()
    {
        _character?.Dispose(); // before the world
        _world?.Dispose();
    }
}
```

## Worlds and bodies

- Units are metres, kilograms, seconds and radians. +Y is up. Gravity is fixed at construction.
- Box sizes are full dimensions, and positions are centres. `AddStaticBox` also takes a `Quaternion`, so a tilted box makes a ramp.
- `AddDynamicBox`, `AddDynamicSphere`, `AddDynamicCapsule` and `AddDynamicCompoundBox` return a `PhysicsBodyId`. `RemoveBody` invalidates it. Pass `continuousCollision: true` for fast bodies.
- Access a world from one thread, call `Step` once per `Update` and dispose it in `Unload`.
- `ApplyLinearImpulse` and `SetLinearVelocity` move a dynamic body and wake it.

## Move a character

- Defaults in [`CharacterControllerSettings`](/reference/smoke-physics/charactercontrollersettings/): radius 0.35, height 1.8, `MaxStepHeight` 0.3, `MaxSlopeDegrees` 45, `GroundSnapDistance` 0.3, `JumpSpeed` 5 m/s, `PushForce` 0 N.
- The constructor throws if `Height` is not more than twice the radius, or `MaxStepHeight` is not below the radius.
- A jump applies only if the character is grounded when the step starts. After creation or `Teleport`, it is not grounded until a `Step` finds ground.
- `TrySetHeight(1.1f)` crouches with the feet fixed. Call `TrySetHeight(Settings.Height)` to stand. It returns `false` and changes nothing when the space above is blocked.
- The capsule stands along world +Y. `State.Position` is its feet. `Teleport` places them without collision checks and clears velocity.
- Set `EnableCharacterContacts = true` if rays, triggers, other opted-in characters or dynamic bodies must detect the character.

## Query the world and filter collisions

```csharp
using System.Numerics;
using Smoke.Physics;
using var world = new PhysicsWorld(new Vector3(0, -9.81f, 0));
world.AddStaticBox(new(4, 4, 1), new(0, 2, -5));
// Layer: what the collider is. Mask: what it collides with.
var debris = new CollisionFilter(CollisionLayer.Debris, CollisionLayer.WorldStatic);
world.AddDynamicBox(Vector3.One, new(2, 1, 0), mass: 2, filter: debris);
var eye = new Vector3(0, 1.6f, 0);
if (world.Raycast(eye, -Vector3.UnitZ, 20, CollisionLayer.WorldStatic, out var hit))
    Console.WriteLine($"{hit.Distance} m, normal {hit.Normal}, body {hit.Body}");

var blocked = world.SweepSphere(eye, 0.3f, new Vector3(0, 0, -10), CollisionLayer.WorldStatic, out float fraction);
var overlapping = world.CheckSphereOverlap(eye, 0.5f);
Span<PhysicsBodyId> nearby = stackalloc PhysicsBodyId[8];
int count = world.OverlapSphere(eye, 3, CollisionLayer.Debris, nearby); // dynamic bodies only
```

`Raycast` without a [layer mask](/reference/smoke-physics/collisionlayer/) skips characters and triggers. Two colliders touch only if each mask includes the other's layer. For a trigger, call `AddStaticBoxTrigger` and read `FillTriggerEvents` after `Step`.

## Draw a rotating body

`Entity` has `Position` and `Visible` only, and the scene draws every part unrotated. A tumbling box drawn as an entity stays axis aligned while its collider rotates. To show rotation, submit your own mesh batch from your `Game`:

```csharp fragment
private MeshBatchHandle _batch;
private ViewportMeshInstance Pose() => new(_world.GetBodyState(_crate).Position,
    _world.GetBodyState(_crate).Orientation, Vector3.One); // the last value is the scale

protected override void ConfigureRenderer(IViewportRenderer renderer) =>
    _batch = renderer.AddMeshBatch(Primitives.Cube().Mesh, [Pose()]);
protected override void Draw(IViewportRenderer renderer) => renderer.SetMeshBatchInstance(_batch, 0, Pose());
```

## Common mistakes

- Assuming the game steps your world. Call `Step` in `Update`. The exception is a world registered with `GameHostBuilder.AddPhysics`: the host steps it, and your own `Step` call throws.
- Passing a half size to `AddStaticBox`. Pass the full size.

## Check it

[`GameTestSession`](/reference/smoke-testing/gametestsession-1/) from `Smoke.Testing` runs fixed steps without a window.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Physics;
using Smoke.Testing;
using Xunit;

public sealed class Drop : Game
{
    private PhysicsWorld _world = null!;
    private CharacterController _character = null!;
    public CharacterState Character => _character.State;
    protected override void Load()
    {
        _world = new PhysicsWorld(new Vector3(0, -9.81f, 0));
        _world.AddStaticBox(new(20, 1, 20), new(0, -0.5f, 0));
        _character = new CharacterController(_world, new CharacterControllerSettings(), new(0, 2, 0));
    }
    protected override void Update(float deltaTime)
    {
        _character.Step(new CharacterInput(new Vector2(Movement.X, Movement.Z) * 4), deltaTime);
        _world.Step(deltaTime);
    }
    protected override void Unload() { _character?.Dispose(); _world?.Dispose(); }
}
public sealed class DropTests
{
    [Fact]
    public async Task LandsAndWalks()
    {
        await using var session = await GameTestSession<Drop>.CreateAsync(() => new Drop());
        session.AdvanceBy(2);
        Assert.True(session.Read(game => game.Character.IsGrounded));
        session.SetMovement(new Vector3(1, 0, 0));
        session.AdvanceBy(1);
        Assert.InRange(session.Read(game => game.Character.Position.X), 3.8f, 4.2f);
    }
}
```
