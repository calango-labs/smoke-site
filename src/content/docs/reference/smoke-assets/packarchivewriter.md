---
title: "PackArchiveWriter"
description: "Builds .smpak archives with optional per-entry Zstandard compression."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/PackArchive.cs)

Builds `.smpak` archives with optional per-entry Zstandard compression.

```csharp
public sealed class PackArchiveWriter : IDisposable
```

## Constructors

```csharp
public PackArchiveWriter(int compressionQuality = 3)
```

## Properties

```csharp
public int EntryCount { get; }
```

## Methods

### AddEntry(string, ReadOnlySpan&lt;byte>, bool)

```csharp
public void AddEntry(string virtualPath, ReadOnlySpan<byte> data, bool compress = true)
```

Adds an entry to the pack archive, rejecting duplicate normalized paths.

### WriteToFile(string)

```csharp
public void WriteToFile(string filePath)
```

Writes the archive atomically to `filePath`.

### WriteToStream(Stream)

```csharp
public void WriteToStream(Stream output)
```

Writes the complete `SMPK` binary archive into a seekable `output` stream.

Signatures without a description:

```csharp
public void Dispose()
```
