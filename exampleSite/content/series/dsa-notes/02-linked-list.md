+++
title = '02 Linked List Implementation & Patterns'
date = 2026-12-21T10:00:00+08:00
draft = false
categories = ['Data Structures']
tags = ['DSA', 'Linked List']
+++

Covers singly and doubly linked list insertion, deletion, reversal, and fast/slow pointer techniques.

## Singly Linked List

Each node stores a value and a pointer to the next node.

### Insertion

Inserting after a known node takes $O(1)$ time:

```cpp
node->next = prev->next;
prev->next = node;
```

### Reversal

Walk the list once and turn every pointer around:

```cpp {title="reverse.cpp"}
Node* reverse(Node* head) {
    Node* prev = nullptr;
    while (head) {
        Node* next = head->next;
        head->next = prev;
        prev = head;
        head = next;
    }
    return prev;
}
```

## Doubly Linked List

A second pointer to the previous node allows deleting a known node in $O(1)$ time, at the cost of extra memory.

## Fast & Slow Pointers

Move one pointer by one node and another by two:

- If they meet, the list contains a cycle.
- When the fast one reaches the end, the slow one is at the middle.
