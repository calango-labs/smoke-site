---
title: Know the limits
description: See what Smoke does not do, so that you or your agent do not search for it.
---

Smoke is young and its API changes often. This page lists things that people and agents commonly expect from a game engine and that Smoke does not have.

## Out of scope

- **2D games.** 2D drawing exists for HUDs, menus and text.
- **A visual editor.** Scenes are C# code or data that your game loads. There are no scene files that an editor opens.

## Not available today

| Expectation | Current state | What to do |
| --- | --- | --- |
| Entity removal | Entities stay in the scene | Hide them or reuse slots with [EntityPool](/reference/smoke-hosting/entitypool/) |
| Adding entities while playing | The scene is sealed after `Load` | Create a pool in `Load` |
| Components or an entity component system | Not present | Keep state in your own classes |
| Linux windows, consoles, mobile or browsers | The runtime opens windows on Windows and macOS | Linux can build and run headless tests |
| Direct3D or OpenGL | Vulkan 1.3 or newer only | Update the graphics driver |

## How to confirm a missing feature

Search the [API reference](/reference/) or the engine source for the concept before you build it yourself. If it is missing, write the smallest version in your game. Do not call a method because another engine has it.
