
export class Queue {

    // 1. Constructor
    constructor() {
        this.items = [];
    }

    // 2. Enqueue: Add element at the rear
    enqueue(value) {
        this.items.push(value);
    }

    // 3. Dequeue: Remove and return front element
    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items.shift();
    }

    // 4. Front: Return first element
    front() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items[0];
    }

    // 5. Rear: Return last element
    rear() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items[this.items.length - 1];
    }

    // 6. isEmpty: Check whether queue is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // 7. Size: Return number of elements
    size() {
        return this.items.length;
    }

    // 8. Clear: Remove all elements
    clear() {
        this.items = [];
    }
}
