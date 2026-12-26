
# JavaScript Data Structures Library

A reusable JavaScript library implementing three fundamental data structures:
Stack, Queue, and Singly Linked List.

## Project Description

This project provides reusable implementations of common data structures
using JavaScript classes and ES Modules.

It demonstrates how data structures store, organize, insert, remove,
and access data.

## Features

### 1. Stack
- Follows LIFO (Last In, First Out).
- push(): Adds an element.
- pop(): Removes the top element.
- peek(): Returns the top element.
- isEmpty(): Checks whether the stack is empty.
- size(): Returns the number of elements.
- clear(): Removes all elements.

### 2. Queue
- Follows FIFO (First In, First Out).
- enqueue(): Adds an element at the rear.
- dequeue(): Removes the front element.
- front(): Returns the first element.
- rear(): Returns the last element.
- isEmpty(): Checks whether the queue is empty.
- size(): Returns the number of elements.
- clear(): Removes all elements.

### 3. Linked List
- Uses connected nodes to store data.
- append(): Adds an element at the end.
- prepend(): Adds an element at the beginning.
- insertAt(): Inserts an element at a given index.
- remove(): Removes an element by value.
- removeAt(): Removes an element by index.
- find(): Searches for a value.
- get(): Returns an element at a given index.
- size(): Returns the number of nodes.
- isEmpty(): Checks whether the list is empty.
- clear(): Removes all nodes.
- toArray(): Converts the list into an array.

## Project Structure

```text
javascript-data-structures/
│
├── src/
│   ├── stack/
│   │   └── Stack.js
│   │
│   ├── queue/
│   │   └── Queue.js
│   │
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   │
│   └── index.js
│
├── examples/
│   └── usage.js
│
├── docs/
│   └── architecture.md
│
├── package.json
└── README.md
```

## Requirements

- Node.js
- npm
- Visual Studio Code (recommended)

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd javascript-data-structures
```

## Usage

Import the data structures from the central entry point:

```javascript
import {
    Stack,
    Queue,
    LinkedList
} from "./src/index.js";
```

### Stack Example

```javascript
const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.peek()); // 30
console.log(stack.pop());  // 30
```

### Queue Example

```javascript
const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.front()); // 10
console.log(queue.dequeue()); // 10
```

### Linked List Example

```javascript
const list = new LinkedList();

list.append(10);
list.append(20);
list.prepend(5);

console.log(list.toArray()); // [5, 10, 20]
```

## Running Examples

Run the example program:

```bash
npm test
```

## Module System

This project uses JavaScript ES Modules with import and export statements.

## Author

Your Name

## License

ISC
