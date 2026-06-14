/**
 * `isOrdered(parent, child)` should return `true` when the parent/child
 * pair already satisfies the heap property — i.e. no swap needed.
 *
 * Max heap: `(p, c) => p >= c`
 * Min heap: `(p, c) => p <= c`
 */

export type HeapProperty<T> = (parent: T, child: T) => boolean;

export class Heap<T> {
  private data: T[] = [];
  private isOrdered: HeapProperty<T>;

  constructor(isOrdered: HeapProperty<T>) {
    this.isOrdered = isOrdered;
  }

  get size(): number {
    return this.data.length;
  }

  get isEmpty(): boolean {
    return this.data.length === 0;
  }

  peek(): T | null {
    if (this.isEmpty) return null;
    return this.data[0];
  }

  push(value: T) {
    this.data.push(value);
    let index = this.data.length - 1;

    this.siftUp(index);
    return this;
  }

  pop(): T | null {
    if (this.isEmpty) {
      return null;
    }

    const top = this.data[0];
    const last = this.data.pop()!;

    if (!this.isEmpty) {
      this.data[0] = last;
      this.siftDown(0);
    }

    return top;
  }

  private siftUp(initialIndex: number) {
    let child = initialIndex;

    while (child > 0) {
      let parent = this.getParent(child);

      /*
      Consumer can give the `HeapProperty function` only two ways:

      1. `(parent, child) => parent > child`, that means they want "parent is always greater that child" which is a property of max heap. And if the HeapProperty function returns false then `this.data[parent] < this.data[child]`, means `parent < child`, so, we need to swap).

      2. `(parent, child) => parent < child`, that means they want "parent is always less that child (can be left child as well as right child)" which is a property of min heap. And if the HeapProperty function returns false then `this.data[parent] > this.data[child]`, means `parent > child`, so, we need to swap).

      */

      if (!this.isOrdered(this.data[parent], this.data[child])) {
        this.swap(child, parent);
        child = parent;
        continue;
      }

      break;
    }
  }

  private siftDown(initialIndex: number) {
    let index = initialIndex;

    while (true) {
      let candidate = index;
      let leftChild = this.getLeftChild(index);
      let rightChild = this.getRightChild(index);

      if (
        leftChild < this.data.length &&
        !this.isOrdered(this.data[candidate], this.data[leftChild])
      ) {
        candidate = leftChild;
      }

      if (
        rightChild < this.data.length &&
        !this.isOrdered(this.data[candidate], this.data[rightChild])
      ) {
        candidate = rightChild;
      }

      if (candidate !== index) {
        this.swap(candidate, index);
        index = candidate;
        continue;
      }

      break;
    }
  }

  private swap(a: number, b: number) {
    let temp = this.data[a];
    this.data[a] = this.data[b];
    this.data[b] = temp;
  }

  private getParent(index: number) {
    return Math.floor((index - 1) / 2);
  }

  private getLeftChild(index: number) {
    return 2 * index + 1;
  }

  private getRightChild(index: number) {
    return 2 * index + 2;
  }
}
