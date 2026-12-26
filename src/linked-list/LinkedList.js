
import { Node } from "./Node.js";

export class LinkedList {

    // 1. Constructor
    constructor() {
        this.head = null;
        this.length = 0;
    }

    // 2. append: Add element at the end
    append(value) {
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.length++;
    }

    // 3. prepend: Add element at the beginning
    prepend(value) {
        const newNode = new Node(value);

        newNode.next = this.head;
        this.head = newNode;

        this.length++;
    }

    // 4. insertAt: Insert at a specific index
    insertAt(index, value) {
        if (index < 0 || index > this.length) {
            return false;
        }

        if (index === 0) {
            this.prepend(value);
            return true;
        }

        const newNode = new Node(value);
        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        newNode.next = current.next;
        current.next = newNode;

        this.length++;
        return true;
    }

    // 5. remove: Remove first matching value
    remove(value) {
        if (this.head === null) {
            return false;
        }

        if (this.head.value === value) {
            this.head = this.head.next;
            this.length--;
            return true;
        }

        let current = this.head;

        while (current.next !== null) {
            if (current.next.value === value) {
                current.next = current.next.next;
                this.length--;
                return true;
            }

            current = current.next;
        }

        return false;
    }

    // 6. removeAt: Remove element at index
    removeAt(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        let removedNode;

        if (index === 0) {
            removedNode = this.head;
            this.head = this.head.next;
        } else {
            let current = this.head;

            for (let i = 0; i < index - 1; i++) {
                current = current.next;
            }

            removedNode = current.next;
            current.next = removedNode.next;
        }

        this.length--;
        return removedNode.value;
    }

    // 7. find: Search for a value
    find(value) {
        let current = this.head;

        while (current !== null) {
            if (current.value === value) {
                return current;
            }

            current = current.next;
        }

        return null;
    }

    // 8. get: Return value at index
    get(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        let current = this.head;

        for (let i = 0; i < index; i++) {
            current = current.next;
        }

        return current.value;
    }

    // 9. size: Return number of nodes
    size() {
        return this.length;
    }

    // 10. isEmpty: Check whether list is empty
    isEmpty() {
        return this.length === 0;
    }

    // 11. clear: Remove all nodes
    clear() {
        this.head = null;
        this.length = 0;
    }

    // Additional helper: Convert list to array
    toArray() {
        const result = [];
        let current = this.head;

        while (current !== null) {
            result.push(current.value);
            current = current.next;
        }

        return result;
    }
}
