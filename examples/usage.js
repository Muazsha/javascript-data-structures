
import {
    Stack,
    Queue,
    LinkedList
} from "../src/index.js";

// STACK
console.log("===== STACK =====");

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log("Top:", stack.peek());
console.log("Removed:", stack.pop());
console.log("Size:", stack.size());

// QUEUE
console.log("\n===== QUEUE =====");

const queue = new Queue();

queue.enqueue(100);
queue.enqueue(200);
queue.enqueue(300);

console.log("Front:", queue.front());
console.log("Removed:", queue.dequeue());
console.log("Size:", queue.size());

// LINKED LIST
console.log("\n===== LINKED LIST =====");

const list = new LinkedList();

list.append(1000);
list.append(2000);
list.append(3000);

console.log("Elements:", list.toArray());
console.log("Found:", list.find(2000));
console.log("Size:", list.size());
