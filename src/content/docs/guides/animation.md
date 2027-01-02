---
title: Animate a character
description: Sample and blend clips on a skeleton, adjust a limb with IK, and send the skinned mesh to the renderer.
---

A [`Skeleton`](/reference/smoke-animation/skeleton/) defines the joints, an [`AnimationClip`](/reference/smoke-animation/animationclip/) animates them, and [`SkeletonPose`](/reference/smoke-animation/skeletonpose/) turns a pose into skinning matrices. Use `Scene.AddSkinned` to add a skinned entity and `Scene.EditPalette` to update its joint matrices. The example below manages a renderer batch directly.

## Example

This game builds a three-joint arm in code, blends two poses and reaches for a target with IK. The arm is a flat ribbon.

```csharp
using System.Numerics;
using Smoke;
using Smoke.Animation;
using Smoke.Graphics.Abstractions;
using Smoke.Hosting;

await Game.RunAsync<ArmGame>();

public sealed class ArmGame : Game
{
    private const int Shoulder = 0, Elbow = 1, Hand = 2;
    private readonly Skeleton _skeleton = CreateSkeleton();
    private readonly JointTransform[] _pose = new JointTransform[3];
    private readonly JointTransform[] _wavePose = new JointTransform[3];
    private readonly Matrix4x4[] _model = new Matrix4x4[3];
    private readonly Matrix4x4[] _palette = new Matrix4x4[3];
    private AnimationClip _wave = null!;
    private SkinnedBatchHandle _batch;
    private float _time;
    public float ReachWeight { get; set; }
    public Vector3 ReachTarget { get; set; } = new(.3f, 1.7f, 0);
    public Vector3 HandPosition => _model[Hand].Translation;

    protected override void Load()
    {
        // Elbow rotation about Z: straight, bent 90 degrees, straight.
        var bent = Quaternion.CreateFromAxisAngle(Vector3.UnitZ, MathF.PI / 2);
        var track = new AnimationTrack(Elbow, AnimationPath.Rotation, AnimationInterpolation.Linear,
            [0f, .5f, 1f], [new(0, 0, 0, 1), new(bent.X, bent.Y, bent.Z, bent.W), new(0, 0, 0, 1)]);
        _wave = new AnimationClip("wave", _skeleton.JointCount, [track]);
        var floor = Scene.Add(Primitives.Box(new(4, .1f, 4)));
        Camera.Follow(floor);
    }

    protected override void Update(float deltaTime)
    {
        _time = _wave.WrapTime(_time + deltaTime);
        // A clip overwrites only its animated components, so start from the rest pose.
        SkeletonPose.CopyRestPose(_skeleton, _pose);
        SkeletonPose.CopyRestPose(_skeleton, _wavePose);
        _wave.Sample(_time, _wavePose);
        PoseBlend.Lerp(_pose, _wavePose, .5f, _pose);
        TwoBoneIK.Solve(_skeleton, _pose, _model, Shoulder, Elbow, Hand,
            ReachTarget, polePosition: new(.3f, .5f, 0), weight: ReachWeight);
        SkeletonPose.ComputeJointPalette(_skeleton, _model, _palette);
    }
    protected override void ConfigureRenderer(IViewportRenderer renderer)
    {
        ViewportMeshInstance[] poses = [new(Vector3.Zero, Quaternion.Identity, Vector3.One)];
        _batch = renderer.AddSkinnedMeshBatch(CreateRibbon(), poses,
            boundsMin: new(-.7f, .7f, -.7f), boundsMax: new(.7f, 2.1f, .7f));
    }
    protected override void Draw(IViewportRenderer renderer) =>
        renderer.SetSkinnedMeshPalettes(_batch, _palette);
    private static Skeleton CreateSkeleton()
    {
        JointTransform Local(float x, float y) => JointTransform.Identity with { Translation = new(x, y, 0) };
        return new Skeleton(["shoulder", "elbow", "hand"], [-1, Shoulder, Elbow],
            [Local(0, 1.4f), Local(.3f, 0), Local(.3f, 0)],
            [Matrix4x4.CreateTranslation(0, -1.4f, 0), Matrix4x4.CreateTranslation(-.3f, -1.4f, 0),
                Matrix4x4.CreateTranslation(-.6f, -1.4f, 0)]);
    }
    private static SkinnedMeshData CreateRibbon()
    {
        var vertices = new MeshVertex[6];
        var weights = new MeshSkinWeights[6];
        for (var i = 0; i < 6; i++)
        {
            var column = i / 2;
            var y = 1.35f + (i % 2) * .1f;
            vertices[i] = new MeshVertex(column * .3f, y, 0, 1, .7f, .5f, 0, 0, 1);
            var joint = (ushort)Math.Min(column, Elbow);
            weights[i] = new MeshSkinWeights(joint, 0, 0, 0, 1, 0, 0, 0);
        }
        uint[] indices = [0, 2, 3, 0, 3, 1, 2, 4, 5, 2, 5, 3];
        var material = MeshMaterial.PreviewDefault with { DoubleSided = true };
        var mesh = new MeshData("Arm", vertices, indices,
            [new MeshPrimitive(0, (uint)indices.Length, 0)], [material]);
        return new SkinnedMeshData(mesh, weights, jointCount: 3);
    }
}
```

## Skeletons and poses

- A pose is a `Span<`[`JointTransform`](/reference/smoke-animation/jointtransform/)`>` of local translation, rotation and scale, one entry per joint.
- Matrices use the `System.Numerics` row-vector order. A child model matrix is `local * parentModel`, and a palette entry is `inverseBind * model`.
- A parent index of -1 marks a root. A skeleton holds 1 to 256 joints, and its constructor throws `ArgumentException` for a cycle or a mismatched array length.
- Positions are metres, angles are radians and clip times are seconds.
- You own the pose, model and palette arrays. Allocate them once with `JointCount` entries and reuse them.

## Sample and blend

`AnimationClip.Sample` does not loop, so pass the time through `WrapTime`. Times past the end hold the last key. `SkeletonPose.EvaluateLoopingPalette` does all the steps when you do not edit the pose. Key times are strictly increasing, and rotation keys are XYZW quaternions.

[`PoseBlend`](/reference/smoke-animation/poseblend/) mixes poses:

- `Lerp` blends two poses with an amount from 0 to 1. The result may be one of the inputs.
- `Blend` mixes several poses stored back to back, with weights that it normalizes. The result must not overlap the inputs.
- `BlendMasked` applies an overlay through a [`BoneMask`](/reference/smoke-animation/bonemask/), and `AddAdditive` adds a pose difference.

For a transition, keep a [`Crossfade`](/reference/smoke-animation/crossfade/), call `Advance(deltaTime)` and pass its `Weight` to `Lerp`. For a speed-driven mix, [`BlendSpace1D`](/reference/smoke-animation/blendspace1d/) computes the weights.

## Inverse kinematics

[`TwoBoneIK`](/reference/smoke-animation/twoboneik/) solves a chain such as shoulder, elbow and hand. Each joint must be a direct child of the one before it. The target and pole are positions in model space, and the pole says which way the middle joint bends. A target out of reach stretches the limb toward it. `Solve` edits the local pose and refreshes the model matrices, so compute the palette afterwards. Apply IK after sampling and blending, and transform a world-space target into model space first.

## Get the palette to the renderer

1. In `ConfigureRenderer`, call `AddSkinnedMeshBatch` with a [`SkinnedMeshData`](/reference/smoke-graphics-abstractions/skinnedmeshdata/), one `ViewportMeshInstance` per character and model-space bounds that cover every pose.
2. In `Update`, compute the pose and palette.
3. In `Draw`, call `SetSkinnedMeshPalettes`. Its length must be the instance count times the joint count, stored instance after instance.

Move or rotate a character with `SetSkinnedMeshInstance`. Vertex joint indices follow the skeleton's joint order, and each vertex's weights sum to 1. Renderer calls belong in `ConfigureRenderer` and `Draw`, not in `Load`, which runs on a worker thread.

## Load authored characters

Clips and their skeleton load at run time from a cooked `.smanim` file. `AnimationPack.Load(path)` returns an [`AnimationPack`](/reference/smoke-assets/animationpack/) with a `Skeleton`, and `Find("walk")` returns the clip or `null`. `Load` rejects `.glb` files, so convert them in a tool that references `Smoke.Assets.Authoring`.

```csharp fragment
using Smoke.Assets;

var pack = AnimationPackAuthoring.LoadGlb("source/hero.glb");
pack.Save("assets/hero.smanim");
```

Use `SkinnedModelAuthoring.LoadGlb` in the authoring project to create a [SkinnedModelAsset](/reference/smoke-assets/skinnedmodelasset/) with a mesh, skeleton and clips.

## Common mistakes

- You add a skinned mesh with `Scene.Add`. Use `Scene.AddSkinned` for a scene entity or `AddSkinnedMeshBatch` for a renderer batch.
- You sample onto last frame's pose. Copy the rest pose first.
- You pass model matrices to the renderer. Pass the palette from `ComputeJointPalette`.
- You retarget a clip every frame. `HumanoidRetargeter` belongs in loading or offline tools.

## Check it

Pose math needs no window or game. This test puts IK fully on and checks that the hand reaches a target within range.

```csharp
using System.Numerics;
using Smoke.Animation;
using Xunit;

public sealed class ArmTests
{
    [Fact]
    public void HandReachesTarget()
    {
        var elbow = JointTransform.Identity with { Translation = new(.3f, 0, 0) };
        var skeleton = new Skeleton(["shoulder", "elbow", "hand"], [-1, 0, 1],
            [JointTransform.Identity, elbow, elbow],
            [Matrix4x4.Identity, Matrix4x4.Identity, Matrix4x4.Identity]);
        var (pose, model) = (new JointTransform[3], new Matrix4x4[3]);
        SkeletonPose.CopyRestPose(skeleton, pose);
        var target = new Vector3(.3f, .3f, 0);
        TwoBoneIK.Solve(skeleton, pose, model, 0, 1, 2, target, polePosition: new(0, 1, 0));
        Assert.True(Vector3.Distance(model[2].Translation, target) < .01f);
    }
}
```

Test game state with `GameTestSession` as in [testing](/guides/testing/). It does not call `ConfigureRenderer` or `Draw`, so check the skinned mesh in a window.

## Limits

- The engine has no cooked file format for skinned meshes. The runtime loads `.smasset` for rigid models and `.smanim` for clips and skeletons.
- Clips support `Linear` and `Step` interpolation, not glTF `CUBICSPLINE`.
