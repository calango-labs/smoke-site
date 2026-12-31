---
title: "ControlPreferencesStore"
description: "Loads and atomically saves versioned control preferences at an application-selected path."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](/source/src/Smoke.Runtime/ControlPreferences.cs)

Loads and atomically saves versioned control preferences at an application-selected path.

```csharp
public sealed class ControlPreferencesStore
```

## Constructors

```csharp
public ControlPreferencesStore(string path, ControlPreferences defaults)
```

## Methods

### Load()

```csharp
public ControlPreferences Load()
```

Returns the application's defaults for absent, malformed, or unsupported files.

Signatures without a description:

```csharp
public Task SaveAsync(ControlPreferences preferences, CancellationToken cancellationToken = default)
```

## Related types

[`ControlPreferences`](/reference/smoke-runtime/controlpreferences/)
