---
title: Save and load progress
description: Write game progress to disk off the game thread without losing the previous save.
---

[`SaveSession<TSnapshot>`](/reference/smoke-persistence/savesession-1/) queues writes of a snapshot and reloads it. [`AtomicFile`](/reference/smoke/atomicfile/) replaces the file safely, and you choose the bytes with a [`BinaryCodec`](/reference/smoke-persistence/binarycodec/) or your own `BinaryWriter` code.

## Example

This game saves its score every five seconds and on exit, and loads it at startup.

```csharp
using System.Text;
using Smoke;
using Smoke.Hosting;
using Smoke.Persistence;
await Game.RunAsync<CollectorGame>();
// Immutable, and it holds copies of everything, because another thread reads it.
public sealed record Progress(int Score, int Best);
public static class ProgressFile
{
    private const uint Magic = 0x31474F50;
    private const int Version = 2;
    public static readonly IBinaryCodec<Progress> Codec = BinaryCodec.Create<Progress>(
        (writer, value) =>
        {
            writer.Write(Magic);
            writer.Write(Version);
            writer.Write(value.Score);
            writer.Write(value.Best);
        },
        reader =>
        {
            if (reader.ReadUInt32() != Magic)
                throw new InvalidDataException("Not a progress file.");
            var version = reader.ReadInt32();
            if (version > Version)
                throw new NotSupportedException($"Save version {version} is newer than this game.");
            var score = reader.ReadInt32();
            // Version 1 did not store the best score.
            return new Progress(score, version >= 2 ? reader.ReadInt32() : score);
        });
    public static Task WriteAsync(string path, Progress progress, CancellationToken cancellationToken) =>
        AtomicFile.ReplaceAsync(path, (stream, _) =>
        {
            using var writer = new BinaryWriter(stream, Encoding.UTF8, leaveOpen: true);
            Codec.Write(writer, progress);
            return Task.CompletedTask;
        }, cancellationToken: cancellationToken);
    public static Progress Read(string path)
    {
        using var reader = new BinaryReader(File.OpenRead(path));
        return Codec.Read(reader);
    }
}
public sealed class CollectorGame : Game
{
    private readonly string _path;
    private SaveSession<Progress>? _session;
    private Task _lastSave = Task.CompletedTask;
    private bool _canSave;
    private float _sinceSave;
    private long _step;
    public CollectorGame() : this(Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "CollectorGame", "progress.sav")) { }
    public CollectorGame(string path) => _path = path;
    public int Score { get; private set; }
    public string? SaveError { get; private set; }
    public int Best { get; private set; }
    public void Collect() => Best = Math.Max(Best, ++Score);
    protected override async ValueTask LoadAsync(CancellationToken cancellationToken)
    {
        _session = new SaveSession<Progress>(_path, ProgressFile.WriteAsync, ProgressFile.Read);
        try
        {
            if (await _session.TryLoadAsync(cancellationToken) is { } saved)
                (Score, Best) = (saved.Score, saved.Best);
            _canSave = true;
        }
        catch (Exception error) when (error is InvalidDataException or EndOfStreamException or FormatException)
        {
            // Keep the damaged file for inspection and start a new game.
            File.Move(_path, _path + ".bad", overwrite: true);
            SaveError = error.Message;
            _canSave = true;
        }
        catch (Exception error) when (error is NotSupportedException or IOException or UnauthorizedAccessException)
        {
            // Do not overwrite a save that this run could not read.
            SaveError = error.Message;
        }
        Scene.Add(Primitives.Cube());
    }
    protected override void Update(float deltaTime)
    {
        _step++;
        _sinceSave += deltaTime;
        if (_lastSave.IsFaulted)
            SaveError = _lastSave.Exception!.GetBaseException().Message;
        // Start a save only when the previous one has finished.
        if (_canSave && _sinceSave >= 5 && _lastSave.IsCompleted)
        {
            _sinceSave = 0;
            _lastSave = _session!.EnqueueSaveAsync(Capture(), _step);
        }
    }
    protected override async ValueTask UnloadAsync(CancellationToken cancellationToken)
    {
        if (_session is null)
            return;
        await using var session = _session;
        // Never write from a game that failed to load.
        if (_canSave)
            await session.EnqueueSaveAsync(Capture(), _step, cancellationToken);
    }
    private Progress Capture() => new(Score, Best);
}
```

## Snapshots and threads

The write delegate runs on a thread pool thread. Capture the snapshot on the game thread, copy every array and list into it (for example `[.. _items]`), and do not change it afterwards. Do not let the delegate read live game fields.

`SaveSession` and the [`SaveCoordinator<TSnapshot>`](/reference/smoke/savecoordinator-1/) inside it follow these rules:

- Writes run one at a time in the order you queue them.
- One write can run and one can wait. A third throws `InvalidOperationException`, so keep the returned task and check it.
- One live coordinator owns each full path. A second one for the same path throws `InvalidOperationException` until you dispose the first.
- `SaveSession` raises a sequence number that is not higher than the last one. `SaveCoordinator` used directly throws for a lower number.
- `TryLoadAsync` waits for the newest unfinished write, throwing if it fails, and returns `null` if the file does not exist. The load delegate runs on the thread that continues the call.
- `DisposeAsync` waits for accepted writes and does not report their errors.

## Failures and versions

A write error faults the task that `EnqueueSaveAsync` returned, so await it or inspect it. `AtomicFile.ReplaceAsync` creates the directory, writes a temporary file beside the target, flushes it to disk and then moves it over the target. If the write fails or is canceled, the previous save stays in place. It keeps no backup of older saves.

Errors from your load delegate come out of `TryLoadAsync` unchanged. Decide what the game does with a damaged file before you save over it.

Write a magic number and a version first. Read every version you have shipped, give new fields a default for old files, and reject newer versions. For a collection, write its length first and read it with `ReadBoundedCount` from [`BinarySaveExtensions`](/reference/smoke-persistence/binarysaveextensions/), which rejects a bad length before you allocate. The same class reads and writes `Vector2`, `Vector3` and `Quaternion`.

## Sectioned and delta archives

[`SaveArchiveBase`](/reference/smoke-persistence/savearchivebase/) suits a game with several independent systems. Each [`ISaveParticipant`](/reference/smoke-persistence/isaveparticipant/) writes its own section with a `SchemaVersion`, the body is Zstandard-compressed with a checksum, and unknown sections are kept for the next save. `Load` does not roll back if a participant throws after others have read their sections. Call `SaveToBytes` on the game thread and use the `byte[]` as your snapshot.

[`DeltaSaveArchive`](/reference/smoke-persistence/deltasavearchive/) writes only the sections of participants that changed. [`RegionalDeltaSaveStore`](/reference/smoke-persistence/regionaldeltasavestore-3/) stores changes by world region.

## Common mistakes

- You pass your live game object as the snapshot. Pass an immutable copy.
- You queue a save every frame. Save at checkpoints or on a timer, and wait for the previous task.
- You discard the returned task. A failed write then goes unnoticed.
- You import both `Smoke` and `Smoke.Core` and call `AtomicFile`. The name is ambiguous, so qualify it.

## Check it

Write to a temporary directory, dispose the session as a shutdown does, and load with a new one.

```csharp
using Smoke.Persistence;
using Xunit;
public sealed class SaveTests
{
    [Fact]
    public async Task ValueSurvivesRestart()
    {
        var path = Path.Combine(Directory.CreateTempSubdirectory().FullName, "score.sav");
        Task Write(string file, string value, CancellationToken token) => File.WriteAllTextAsync(file, value, token);
        await using (var first = new SaveSession<string>(path, Write, File.ReadAllText))
            await first.EnqueueSaveAsync("42", sequence: 1);
        await using var second = new SaveSession<string>(path, Write, File.ReadAllText);
        Assert.Equal("42", await second.TryLoadAsync());
    }
}
```

To test a whole game, pass it a save path, dispose one `GameTestSession` and read the values in a second one. See [testing](/guides/testing/).

## Limits

- `SaveSession` manages one file. It provides no save slots or backups.
