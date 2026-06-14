import { Heap } from "./heap";

export function maxHeap<T>(valueOf: (item: T) => number) {
  return new Heap<T>(
    (parent: T, child: T) => valueOf(parent) >= valueOf(child),
  );
}

export function minHeap<T>(valueOf: (item: T) => number) {
  return new Heap<T>(
    (parent: T, child: T) => valueOf(parent) <= valueOf(child),
  );
}

export function priorityQueue<T>(valueOf: (item: T) => number) {
  return maxHeap(valueOf);
}
