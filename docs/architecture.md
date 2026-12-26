
# System Architecture

## 1. Introduction

The JavaScript Data Structures Library is organized into
independent modules.

It implements three data structures:

1. Stack
2. Queue
3. Singly Linked List

Each data structure has its own class and implementation file.

The library uses JavaScript ES Modules to organize and export
its components.

## 2. Architecture Overview

The system follows a modular architecture.

Each data structure is implemented independently and
exported through a central entry point.

```text
              Application
                   |
                   v
                index.js
                   |
          +--------+--------+
          |        |        |
          v        v        v
        Stack    Queue   LinkedList
                            |
                            v
                           Node
```

## 3. Component Description

### 3.1 Stack Module

Location: src/stack/Stack.js

The Stack module implements the LIFO principle.

LIFO means Last In, First Out.

Elements are added and removed from the same end.

Main operations:

- push()
- pop()
- peek()
- isEmpty()
- size()
- clear()

### 3.2 Queue Module

Location: src/queue/Queue.js

The Queue module implements the FIFO principle.

FIFO means First In, First Out.

Elements are added at the rear and removed from the front.

Main operations:

- enqueue()
- dequeue()
- front()
- rear()
- isEmpty()
- size()
- clear()

### 3.3 Linked List Module

Location: src/linked-list/

The Linked List module implements a singly linked list.

Each node contains:

- value: Stores the data.
- next: References the next node.

The LinkedList class manages the nodes using a head reference.

Main operations:

- append()
- prepend()
- insertAt()
- remove()
- removeAt()
- find()
- get()
- size()
- isEmpty()
- clear()
- toArray()

### 3.4 Node Module

Location: src/linked-list/Node.js

The Node class represents an individual element
in the linked list.

Each node stores a value and a reference to the next node.

## 4. Central Entry Point

Location: src/index.js

The index.js file acts as the central entry point.

It re-exports Stack, Queue, and LinkedList.

This allows applications to import all three
data structures from one file.

## 5. Data Flow

The application imports the required classes from index.js.

The application creates objects from those classes.

The objects execute their respective operations.

The results are returned to the application.

## 6. Technology Used

- JavaScript
- Node.js
- npm
- ES Modules
- Visual Studio Code

## 7. Design Principles

### Modularity

Each data structure has its own implementation.

### Reusability

The classes can be imported and reused in other applications.

### Encapsulation

Each class manages its own internal data.

### Maintainability

The modular structure makes the project easier to understand,
test, and update.

## 8. Conclusion

The library uses a modular architecture to implement
Stack, Queue, and Singly Linked List.

The central entry point provides a simple interface
for applications to access the implemented data structures.
