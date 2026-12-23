+++
title = '02 CPU Scheduling Algorithms'
date = 2026-12-18T14:00:00+08:00
draft = false
categories = ['Operating Systems']
tags = ['OS', 'Scheduling']
+++

Comparing FCFS, SJF, SRTF, and Round Robin scheduling algorithms and average waiting time trade-offs.

## Algorithms

### FCFS

Runs processes in arrival order. One long job at the front makes everyone else wait.

### SJF & SRTF

Shortest Job First minimizes the average waiting time when all jobs arrive together. SRTF is its preemptive version. Both need an estimate of the next CPU burst.

### Round Robin

Gives each process a time quantum in turn. A short quantum responds faster but spends more time on context switches.

## Average Waiting Time

Three jobs arrive at time 0 with bursts of 24, 3, and 3 ms:

| Algorithm | Waiting times (ms) | Average (ms) |
| --- | --- | --- |
| FCFS | 0, 24, 27 | 17 |
| SJF | 6, 0, 3 | 3 |

```mermaid
flowchart LR
  Ready[Ready queue] --> CPU[CPU]
  CPU -- Quantum expires --> Ready
  CPU -- Finished --> Done([Done])
```
