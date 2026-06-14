/**
 * @heap-lib — Personal data structures library
 *
 * Heap
 * A generic heap implementation built on the Strategy pattern.
 * The HeapProperty function determines ordering — the heap itself
 * has no opinion on max vs min.
 *
 * Usage:
 *   import { Heap, maxHeap, minHeap, priorityQueue } from '@raju/ds';
 *
 * Direct construction (Strategy pattern):
 *   const h = new Heap<number>((p, c) => p >= c);  // max heap
 *
 * Via factories:
 *   const h = maxHeap<number>(x => x);
 *   const pq = priorityQueue<Task>(t => t.priority);
 */

export type { HeapProperty } from "./src/heap";
export { Heap } from "./src/heap";
export { maxHeap, minHeap, priorityQueue } from "./src/heap-factories";
