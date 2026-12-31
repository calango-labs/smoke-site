---
title: "AudioPreferencesStore"
description: "Loads and atomically saves versioned audio preferences at an application-selected path."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Runtime`](/reference/smoke-runtime/), assembly `Smoke.Runtime`, [source](/source/src/Smoke.Runtime/AudioPreferences.cs)

Loads and atomically saves versioned audio preferences at an application-selected path.

```csharp
public sealed class AudioPreferencesStore
```

## Constructors

```csharp
public AudioPreferencesStore(string path, AudioPreferences defaults)
```

## Methods

### Load()

```csharp
public AudioPreferences Load()
```

Returns the application's defaults for absent, malformed, or unsupported files.

Signatures without a description:

```csharp
public Task SaveAsync(AudioPreferences preferences, CancellationToken cancellationToken = default)
```

## Related types

[`AudioPreferences`](/reference/smoke-runtime/audiopreferences/)
