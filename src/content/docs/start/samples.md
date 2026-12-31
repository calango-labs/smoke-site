---
title: Study the samples
description: Find a complete small game to read, run and copy from.
---

The [smoke-samples](https://github.com/calango-labs/smoke-samples) repository contains complete games built only from primitives. Each one has its own project, controls and README.

| Sample | Shows | Read it for |
| --- | --- | --- |
| [Beacon Run](https://github.com/calango-labs/smoke-samples/tree/main/samples/BeaconRun) | Flying through three targets | `Restart`, progress bars drawn with overlay rectangles, atmosphere |
| [Third Person](https://github.com/calango-labs/smoke-samples/tree/main/samples/ThirdPerson) | Walking a physics course | `CharacterController`, crouching, a camera that avoids walls, landing dust and shake |

## Run a sample

Use PowerShell 7 in an empty folder. The setup script downloads the engine commit that the samples were tested with.

```powershell
git clone https://github.com/calango-labs/smoke-samples.git
cd smoke-samples
./eng/setup.ps1
dotnet run --project samples/BeaconRun -c Release
```

The samples can use an older engine commit than this documentation. When they differ, follow the source of the engine you compile against.

## What to copy

- **Structure.** Both samples keep level construction in `Course.cs` and rules in the `Game` class.
- **Input between steps.** Third Person stores a jump press in a field and clears it after the next fixed step, so a press is never lost or repeated.
- **Tests.** The `tests` folder drives Third Person without a window at several frame rates.
