---
title: "IContactVisitor"
description: "Receives the contacts the solver holds, on the physics thread."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsWorld.Contacts.cs)

Receives the contacts the solver holds, on the physics thread. Callbacks must leave the world unchanged.

```csharp
public interface IContactVisitor
```

## Methods

### Contact(Vector3, Vector3, float)

```csharp
void Contact(Vector3 point, Vector3 normal, float depth)
```

A point where two colliders touch.

- `point`: The world position.
- `normal`: Unit direction that pushes the first body away from the second.
- `depth`: Overlap in metres. Negative when the surfaces are only about to touch.
