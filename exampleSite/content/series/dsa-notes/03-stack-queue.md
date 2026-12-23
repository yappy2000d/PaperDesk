+++
title = '03 Stack & Queue Applications'
date = 2026-12-21T15:00:00+08:00
draft = false
categories = ['Data Structures']
tags = ['DSA', 'Stack', 'Queue']
+++

Common applications of LIFO stacks and FIFO queues in bracket matching, monotonic stacks, and BFS.

## Stack Applications

### Bracket Matching

Push every opening bracket. Each closing bracket must match the one on top, and the stack must be empty at the end.

### Monotonic Stack

Keeping the stack sorted finds the next greater element of every item in $O(n)$ time, because each index is pushed and popped at most once:

```python {title="next_greater.py"}
def next_greater(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)
    stack = []
    for i, value in enumerate(nums):
        while stack and nums[stack[-1]] < value:
            result[stack.pop()] = value
        stack.append(i)
    return result
```

## Queue Applications

### Breadth-First Search

A queue visits a graph level by level, which gives shortest paths when all edges have the same weight.
