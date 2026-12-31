---
title: Publish a game
description: Build a self-contained executable with Native AOT and leave out features you do not use.
---

Smoke supports Native AOT, which compiles the game to machine code. The player needs no .NET installation. A normal self-contained build also works while you develop.

## Configure the project

Add these properties to the game's `.csproj`.

```xml
<PropertyGroup>
  <PublishAot>true</PublishAot>
  <IsAotCompatible>true</IsAotCompatible>
</PropertyGroup>
```

`IsAotCompatible` makes the build warn about code that Native AOT cannot compile.

## Publish on Windows

Install the "Desktop development with C++" workload of Visual Studio and a Windows SDK first. Native AOT uses their linker.

```sh
dotnet publish Flight -c Release -r win-x64 -p:TrimMode=full -o publish
```

Start `publish/Flight.exe` on the machine you built on, then on another one. The player needs a graphics driver with Vulkan 1.3.

Native AOT cannot build for another operating system. Publish the macOS version on a Mac.

## Leave out renderer features

These switches remove a feature and its shaders from the executable. Pass each one as `-p:Name=false`.

| Property | Removes |
| --- | --- |
| `SmokeVolumetricFog` | Volumetric fog |
| `SmokeVolumetricClouds` | Volumetric clouds |
| `SmokeLakeWater` | The lake water material |
| `SmokeGrass` | GPU-placed grass |
| `SmokeGpuParticles` | GPU particles |

Gameplay features such as weather, inventory or vehicles need no switch. The compiler removes the types that your game never uses.

## Common mistakes

- Using reflection, `dynamic` or JSON serialization without source generation. They work in a normal build and fail after publishing. Fix the `IL` warnings that the build shows.
- Testing only with `dotnet run`. Start the published executable before you share it.
- Loading files relative to the current folder. Use `AppContext.BaseDirectory`, because a player can start the game from anywhere.

## Limits

- The engine has no installer, updater or store integration.
- The runtime opens windows on Windows and macOS only.
