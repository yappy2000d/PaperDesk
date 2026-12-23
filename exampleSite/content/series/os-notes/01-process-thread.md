+++
title = '01 Processes vs Threads'
date = 2026-12-15T10:00:00+08:00
draft = false
categories = ['Operating Systems']
tags = ['OS', 'Process']
+++

Comparing processes and threads in terms of address space isolation, context-switch overhead, and synchronization.

## Address Space

| | Process | Thread |
| --- | --- | --- |
| Code, data, heap | Separate | Shared |
| Stack, registers | Own | Own |
| A crash affects | Itself | The whole process |

## Context Switch

Switching between threads of one process keeps the same address space. Switching between processes also changes the page table, which can make later memory accesses miss the TLB.

## Synchronization

### Race Conditions

`count += 1` reads, adds, and writes. Two threads that interleave these steps can lose an update.

### Mutual Exclusion

A mutex lets one thread at a time enter the critical section:

```c
pthread_mutex_lock(&lock);
count += 1;
pthread_mutex_unlock(&lock);
```
