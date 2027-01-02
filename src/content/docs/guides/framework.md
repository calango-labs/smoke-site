---
title: Build a pickup with GameScene
description: Use Smoke.GameFramework to build a scene, move an entity and test a pickup without a window.
---

`Smoke.GameFramework` provides scenes, input and UI. The [Game](/reference/smoke/game/) class in `Smoke` connects these features to the game loop and window. You can also use them directly.

## Collect a pickup

Put this test in the test project from [Create a game](/start/create-a-game/). The cube starts outside the pickup radius. Moving it one unit along negative Z brings it within reach.

```csharp
using System.Numerics;
using Smoke.Hosting;
using Xunit;

public class PickupTests
{
    [Fact]
    public void PlayerCollectsOnce()
    {
        var scene = new GameScene();
        var player = scene.Add(Primitives.Cube());
        var coin = scene.Add(Primitives.Sphere(0.25f), new(0, 0, -1.5f));

        Assert.False(TryCollect(player, coin));
        player.Position -= Vector3.UnitZ;
        Assert.True(TryCollect(player, coin));
        Assert.False(coin.Visible);
        Assert.False(TryCollect(player, coin));
    }

    private static bool TryCollect(Entity player, Entity coin)
    {
        if (!coin.Visible || Vector3.DistanceSquared(player.Position, coin.Position) > 1f)
            return false;

        coin.Visible = false;
        return true;
    }
}
```

Run `dotnet test`. The last assertion catches a common scoring bug. A hidden entity still has a position, so a distance check alone can award points every frame.

## Use the same rule in a game

1. In `Load`, add both entities to the game's [Scene](/guides/scenes/) and keep their handles in fields.
2. In [Update](/guides/game-loop/), move the player with [input](/guides/input/). Call `TryCollect` after movement and increment the score only when it returns `true`.
3. Display the score in the [HUD](/guides/ui/).

This rule checks the distance between two centers. It ignores walls and mesh shapes. Use [physics queries](/guides/physics/) when obstacles affect collection.
