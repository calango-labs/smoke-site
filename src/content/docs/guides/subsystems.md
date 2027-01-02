---
title: Test physics and AI in isolation
description: Simulate a falling ball and time a guard's state transition in independent headless tests.
---

Each example runs with `dotnet test` in the [generated test project](/start/create-a-game/). Neither needs a scene or a window.

## Physics — drop a ball

```csharp
using System.Numerics;
using Smoke.Physics;
using Xunit;

public class GravityTests
{
    [Fact]
    public void BallFallsForHalfASecond()
    {
        using var world = new PhysicsWorld(new Vector3(0, -9.81f, 0));
        var ball = world.AddDynamicSphere(0.25f, new(0, 3, 0), mass: 1);

        for (int i = 0; i < 30; i++)
            world.Step(1f / 60f);

        Assert.InRange(world.GetBodyState(ball).Position.Y, 1.6f, 1.9f);
    }
}
```

The ball starts three meters up. After half a second its center is about 1.8 meters high. There is no floor in this world. To see it land, [add a static collider and copy the body pose to an entity](/guides/physics/).

## AI — start a patrol after two seconds

```csharp
using Smoke.AI;
using Xunit;

public class GuardTests
{
    private enum Mode { Waiting, Patrolling }

    [Fact]
    public void GuardWaitsBeforePatrolling()
    {
        var guard = new StateMachine<Mode>();
        guard.Initialize(Mode.Waiting);
        for (int i = 0; i < 8; i++)
        {
            guard.Step(0.25f);
            if (guard.HasBeenInStateFor(2f))
                guard.TransitionTo(Mode.Patrolling);

            Assert.Equal(i < 7 ? Mode.Waiting : Mode.Patrolling, guard.CurrentState);
        }
        Assert.Equal(0f, guard.TimeInState);
    }
}
```

A transition resets the timer. Keep the state machine across steps. Reinitializing it each frame keeps the guard waiting forever. The game chooses the next state and [navigation](/guides/navigation/) supplies a route.

## More examples

| Task | Guide |
| --- | --- |
| Load a mesh and animate a character | [Models](/guides/models/) and [animation](/guides/animation/) |
| Configure rendering | [Graphics](/guides/graphics/) |
| Play a sound | [Audio](/guides/audio/) |
| Persist game state | [Saving](/guides/saving/) |
