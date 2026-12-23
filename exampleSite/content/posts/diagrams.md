+++
title = 'Diagrams'
date = 2026-12-10T09:00:00+08:00
description = 'Draw flowcharts, sequence diagrams, and more from plain text with Mermaid and flowchart.js.'
categories = ['Features']
tags = ['Diagrams', 'Markdown']
ai = true
+++

A code block with the language `mermaid` or `flowchart` becomes a diagram. Diagrams follow the light or dark theme, and a click enlarges them.

## Mermaid

### Flowchart

```mermaid
flowchart LR
  Draft[Write a draft] --> Review{Ready?}
  Review -- No --> Draft
  Review -- Yes --> Publish([Publish])
```

### Sequence Diagram

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /posts/
  S-->>B: 200 OK
  B->>S: GET /css/bundle.css
  S-->>B: 304 Not Modified
```

### State Diagram

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Published: publish
  Published --> Draft: unpublish
  Published --> [*]
```

## flowchart.js

```flowchart
st=>start: Start
op=>operation: Read the next line
cond=>condition: End of file?
e=>end: Done

st->op->cond
cond(yes)->e
cond(no)->op
```
