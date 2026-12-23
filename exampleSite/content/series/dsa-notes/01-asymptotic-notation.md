+++
title = '01 Asymptotic Notation & Complexity Analysis'
date = 2026-12-20T10:00:00+08:00
draft = false
categories = ['Data Structures']
tags = ['DSA', 'Big-O']
+++

An introduction to $O$, $\Omega$, and $\Theta$ notation, and how to analyze loops and recurrence relations.

## Three Bounds

| Notation | Meaning | Reads as |
| --- | --- | --- |
| $O(g)$ | Upper bound | Grows no faster than $g$ |
| $\Omega(g)$ | Lower bound | Grows no slower than $g$ |
| $\Theta(g)$ | Tight bound | Grows at the same rate as $g$ |

## Analyzing Loops

### Nested Loops

Multiply the work of each level. Here the inner loop runs $i$ times:

```python
for i in range(n):
    for j in range(i):
        visit(i, j)
```

$$
\sum_{i=0}^{n-1} i = \frac{n(n-1)}{2} = \Theta(n^2)
$$

### Halving Loops

A loop that halves its range on every step runs $\Theta(\log n)$ times.

## Recurrence Relations

Merge sort splits the input in two and merges in linear time:

$$
T(n) = 2T(n/2) + \Theta(n) = \Theta(n \log n)
$$
