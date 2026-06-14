# @raju/heap

A production-grade, generic Heap data structure for TypeScript — built on the **Strategy pattern** with a **Factory** API for common use cases.

---

## Installation

In your project's `package.json`:

```json
{
  "dependencies": {
    "@raju/heap": "file:../../packages/heap-lib"
  }
}
```

Then run:

```bash
npm install
```

---

## Usage

### Via factories (recommended)

```typescript
import { maxHeap, minHeap, priorityQueue } from "@raju/heap";

// Numbers
const max = maxHeap<number>((x) => x);
max.push(3).push(1).push(5);
max.pop(); // 5

const min = minHeap<number>((x) => x);
min.push(3).push(1).push(5);
min.pop(); // 1

// Objects
type Task = { name: string; priority: number };

const pq = priorityQueue<Task>((t) => t.priority);
pq.push({ name: "Fix bug", priority: 3 });
pq.push({ name: "Deploy hotfix", priority: 5 });
pq.pop(); // { name: 'Deploy hotfix', priority: 5 }
```

### Via direct construction (Strategy pattern)

Use this when you need custom ordering logic the factories do not cover.

```typescript
import { Heap } from "@raju/heap";

// Max heap
const max = new Heap<number>((p, c) => p >= c);

// Min heap
const min = new Heap<number>((p, c) => p <= c);

// Multi-key: earliest deadline first, break ties by highest priority
type Task = { name: string; deadline: number; priority: number };

const heap = new Heap<Task>((p, c) => {
  if (p.deadline !== c.deadline) return p.deadline <= c.deadline;
  return p.priority >= c.priority;
});
```

---

## API

### `new Heap<T>(isOrdered)`

```typescript
constructor(isOrdered: HeapProperty<T>)
```

Creates a heap with a custom ordering strategy. See [HeapProperty](#heappropertyt) below.

---

### `heap.push(value)`

```typescript
push(value: T): this
```

Inserts a value into the heap. Returns `this` — chainable.

```typescript
heap.push(1).push(2).push(3);
```

---

### `heap.pop()`

```typescript
pop(): T | null
```

Removes and returns the top element. Returns `null` if the heap is empty.

---

### `heap.peek()`

```typescript
peek(): T | null
```

Returns the top element without removing it. Returns `null` if the heap is empty.

---

### `heap.size`

```typescript
get size(): number
```

Number of elements currently in the heap.

---

### `heap.isEmpty`

```typescript
get isEmpty(): boolean
```

`true` if the heap has no elements.

---

## Factories

### `maxHeap<T>(valueOf)`

```typescript
function maxHeap<T>(valueOf: (item: T) => number): Heap<T>;
```

Creates a max heap. The element with the **largest** value is always at the top.

---

### `minHeap<T>(valueOf)`

```typescript
function minHeap<T>(valueOf: (item: T) => number): Heap<T>;
```

Creates a min heap. The element with the **smallest** value is always at the top.

---

### `priorityQueue<T>(valueOf)`

```typescript
function priorityQueue<T>(valueOf: (item: T) => number): Heap<T>;
```

Alias for `maxHeap`. The element with the **highest priority** is always at the top.

---

## `HeapProperty<T>`

```typescript
type HeapProperty<T> = (parent: T, child: T) => boolean;
```

The ordering contract the heap enforces between every parent and child node.

- Return `true` — pair is already in correct order, no swap needed
- Return `false` — pair violates heap order, swap will occur

`HeapProperty<T>` is exported so you can write project-specific factories without modifying this library.

```typescript
import { Heap } from "@raju/heap";
import type { HeapProperty } from "@raju/heap";

type Task = { deadline: number; priority: number };

function deadlineQueue(
  getDeadline: (t: Task) => number,
  getPriority: (t: Task) => number,
): Heap<Task> {
  const isOrdered: HeapProperty<Task> = (p, c) => {
    if (getDeadline(p) !== getDeadline(c))
      return getDeadline(p) <= getDeadline(c);
    return getPriority(p) >= getPriority(c);
  };
  return new Heap<Task>(isOrdered);
}
```

---

## Design decisions

**Strategy pattern** — `Heap<T>` has no opinion on max vs min. The ordering algorithm is injected as `HeapProperty<T>`. Swap the strategy, get a different heap — zero changes to the core class.

**Factory pattern** — `maxHeap`, `minHeap`, and `priorityQueue` are named factory functions that encode common strategies. Consumers get intention-revealing APIs without knowing what `HeapProperty` is.

**Single Responsibility** — `Heap` maintains the heap property. Factories own ordering knowledge. These are independent reasons to change and will never interfere.

**Open/Closed** — New ordering strategies are new factory functions. The `Heap` class is never modified to accommodate them.

**Encapsulation** — `siftUp`, `siftDown`, `swap`, and the underlying array are fully private. Consumers depend only on the public API. Internals can be rewritten freely.

---

## Complexity

| Operation | Time complexity |
| --------- | --------------- |
| `push`    | O(log n)        |
| `pop`     | O(log n)        |
| `peek`    | O(1)            |
| `size`    | O(1)            |
| `isEmpty` | O(1)            |

Space complexity: O(n)
