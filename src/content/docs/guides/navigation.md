---
title: Find paths for agents
description: Bake a navigation mesh from triangles, plan a route, handle failures and move an agent along it.
---

[`NavMeshGeometryBuilder`](/reference/smoke-navigation/navmeshgeometrybuilder/) collects walkable geometry, [`NavMeshWorld`](/reference/smoke-navigation/navmeshworld/) bakes it, and [`NavMeshQuery`](/reference/smoke-navigation/navmeshquery/) plans routes. A query returns waypoints. Your code moves the agent.

## Example

An agent walks through a doorway to the other side of a wall. R restarts.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Hosting;
using Smoke.Navigation;

await Game.RunAsync<Courier>();
sealed class Courier : Game
{
    private readonly Vector3[] _path = new Vector3[32];
    private NavMeshQuery _query = null!;
    private Entity _agent;
    private int _count, _next;
    public Vector3 Feet { get; private set; }
    public NavMeshPathStatus Status { get; private set; }
    protected override void Load()
    {
        var geometry = new NavMeshGeometryBuilder();
        AddBlock(geometry, new(20, 1, 20), new(0, -0.5f, 0)); // floor
        AddBlock(geometry, new(12.8f, 2.8f, 0.6f), new(-3.6f, 1.4f, 0));
        AddBlock(geometry, new(4.8f, 2.8f, 0.6f), new(7.6f, 1.4f, 0));
        var world = NavMeshWorld.BuildSolo(geometry, NavMeshBuildSettings.HumanoidDefault);
        _query = world.CreateQuery();
        _query.Prewarm(); // reserve search memory before gameplay
        _agent = Scene.Add(Primitives.Box(new(0.6f, 1.8f, 0.6f)), color: new(0.1f, 0.7f, 0.6f));
        Restart();
    }

    private void AddBlock(NavMeshGeometryBuilder geometry, Vector3 size, Vector3 center)
    {
        geometry.AddBox(center, size, Quaternion.Identity);
        Scene.Add(Primitives.Box(size), center, new Vector3(0.3f, 0.35f, 0.4f));
    }

    protected override void Restart()
    {
        Feet = new Vector3(-3, 0, -5);
        var result = _query.PlanPath(Feet, new Vector3(-3, 0, 5), _path, halfExtents: new(1, 2, 1));
        Status = result.Status;
        _count = result.Count; // 0 when planning fails
        _next = 0;
        Place();
    }

    protected override void Update(float deltaTime)
    {
        if (_next < _count)
        {
            var offset = _path[_next] - Feet;
            float step = 3 * deltaTime; // 3 m/s
            if (offset.Length() <= step) Feet = _path[_next++];
            else Feet += Vector3.Normalize(offset) * step;
        }
        Place();
    }
    private void Place() => _agent.Position = Feet + new Vector3(0, 0.9f, 0);
}
```

## Build the mesh

- Coordinates are metres with +Y up. `AddBox` takes center, full size and rotation.
- `AddTriangles` needs counter-clockwise winding, so that `Cross(p1 - p0, p2 - p0)` points out of the surface. `AddHeightmapPatch` adds terrain.
- [`NavMeshBuildSettings`](/reference/smoke-navigation/navmeshbuildsettings/) defaults: `CellSize` 0.25, `CellHeight` 0.2, `AgentHeight` 1.85, `AgentRadius` 0.4, `AgentMaxClimb` 0.45, `AgentMaxSlopeDegrees` 45.
- Bake during `Load`. `BuildSolo` makes a static mesh. `BuildTiled` adds runtime obstacles, and `SaveTiled` and `LoadTiled` store its baked result.
- `NavMeshWorld` and `NavMeshQuery` are not disposable. Plan when the goal or mesh changes, not every step.

## Read the result

`PlanPath` writes waypoints into your span and returns a [`NavMeshPathResult`](/reference/smoke-navigation/navmeshpathresult/). `halfExtents` is how far it searches from each end for walkable surface.

| `Status` | Meaning | What to do |
| --- | --- | --- |
| `Complete` | The waypoints reach the projected goal. | Follow them. |
| `Partial` | Only a prefix: unreachable goal, search budget or full buffer. | Check `Flags`. Follow and replan, or reject it. |
| `NoPath` | No usable route. | Choose another goal. |
| `StartProjectionFailed` | No walkable surface near the start. | Fix the position or extents. |
| `GoalProjectionFailed` | No walkable surface near the goal. | Choose another goal. |
| `EmptyWorld` | The bake has no walkable polygons. | Check geometry, winding and settings. |
| `DestinationEmpty` | Your span has length zero. | Pass a larger span. |

- `Complete` refers to `ProjectedGoal`, which can differ from the point you asked for. Compare the two if precision matters.
- `MaxSearchNodes` defaults to 2048. `DetourMarginMeters` defaults to 48 and limits how far a tiled search strays from the box around both ends.
- A route holds at most 256 polygons and 256 waypoints.

## Move with a CharacterController

For collision and gravity, feed the horizontal direction to a [`CharacterController`](/guides/physics/) built from the same geometry. Treat a waypoint as reached by horizontal distance: mesh heights are approximate, and the example above walks 0.2 m above its floor.

```csharp fragment
var velocity = Vector2.Zero; // step even without a waypoint, so gravity applies
if (_next < _count)
{
    var offset = _path[_next] - character.State.Position;
    var flat = new Vector2(offset.X, offset.Z);
    if (flat.Length() < 0.3f) _next++;
    else velocity = Vector2.Normalize(flat) * 3;
}
character.Step(new CharacterInput(velocity), deltaTime);
```

## Block a route at run time

```csharp
using System.Numerics;
using Smoke.Navigation;
var geometry = new NavMeshGeometryBuilder();
geometry.AddBox(new(0, -0.5f, 0), new(20, 1, 20), Quaternion.Identity);
var world = NavMeshWorld.BuildTiled(geometry, NavMeshBuildSettings.HumanoidDefault, maxObstacles: 16);
var query = world.CreateQuery();
// A wall across the floor. This call takes center and half extents.
var wall = world.AddBoxObstacle(new(0, 1, 0), new(11, 2, 1));
while (!world.UpdateDynamicObstacles()) { } // queries see it after the rebuild
Span<Vector3> path = stackalloc Vector3[32];
var result = query.PlanPath(new(0, 0, -5), new(0, 0, 5), path, new(1, 2, 1));
Console.WriteLine(result.Status); // Partial
world.RemoveObstacle(wall);
while (!world.UpdateDynamicObstacles()) { }
```

During gameplay, call `UpdateDynamicObstacles` once per update instead of looping, then replan. [`NavMeshAsyncUpdater`](/reference/smoke-navigation/navmeshasyncupdater/) rebuilds on the thread pool: call `TryScheduleUpdate`, and `WaitForIdle` before you query or change obstacles. Dispose the updater. Give each thread its own query.

## Common mistakes

- Copying the argument order of `AddStaticBox(size, position)` to `AddBox`. The builder takes center first.
- Expecting `Count > 0` to mean success. Check `Status`, because a partial route also has waypoints.
- Keeping `AgentMaxClimb` at 0.45 with a default `CharacterController`, which steps only 0.3. Set the climb to 0.3.
- Passing full sizes to `AddBoxObstacle`. It takes half extents.
- Calling `AddBoxObstacle` on a `BuildSolo` mesh. It throws `InvalidOperationException`.
- Setting the node budget with `CreateQuery(maxNodes)`. The query does not use that argument. Set `MaxSearchNodes`.

## Check it

[`GameTestSession`](/reference/smoke-testing/gametestsession-1/) runs the agent without a window.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Navigation;
using Smoke.Testing;
using Xunit;

public sealed class Scout : Game
{
    public NavMeshPathResult Result { get; private set; }
    protected override void Load()
    {
        var geometry = new NavMeshGeometryBuilder();
        geometry.AddBox(new(0, -0.5f, 0), new(12, 1, 12), Quaternion.Identity);
        var world = NavMeshWorld.BuildSolo(geometry, NavMeshBuildSettings.HumanoidDefault);
        Span<Vector3> path = stackalloc Vector3[16];
        Result = world.CreateQuery().PlanPath(new(-4, 0, 0), new(4, 0, 0), path, new(1, 2, 1));
    }
    protected override void Update(float deltaTime) { }
}
public sealed class ScoutTests
{
    [Fact]
    public async Task FindsTheRoute()
    {
        await using var session = await GameTestSession<Scout>.CreateAsync(() => new Scout());
        Assert.Equal(NavMeshPathStatus.Complete, session.Read(game => game.Result.Status));
    }
}
```

## Limits

A query does not move agents. `PlanPath` does not mark links added with `AddOffMeshLink`, so use `TryFindNextStep` to detect them.
