+++
title = 'Markdown Syntax Test'
date = 2026-12-21T18:40:00+08:00
draft = false
description = 'A complete Markdown test page covering headings, text formatting, blockquotes, lists, task lists, tables, horizontal rules, and footnotes.'
categories = ['Testing']
tags = ['Markdown', 'Typography']
ai = true
+++

This post tests standard and extended Markdown typography across mobile and desktop viewports.

## Text Formatting & Links

A paragraph with **bold text**, *italic text*, ***bold italic***, ~~strikethrough~~, and `inline_code()`. Links can point internally to [Posts](/posts/) or externally to [Hugo Docs](https://gohugo.io/).

## Blockquotes

> Simplicity is a prerequisite for reliability.
>
> > A nested blockquote to verify indentation and border contrast in both light and dark modes.

## Lists & Task Lists

### Unordered List
- First item
  - Sub-item A
  - Sub-item B
- Second item

### Ordered List
1. Initialize project configuration
2. Design mobile-first layout and drawer
3. Implement desktop responsive sidebar

### Task List
- [x] Mobile home and drawer
- [x] Infinite-scroll posts list
- [x] Desktop two-column sidebar

## Table

| Feature | Implementation | Status | Notes |
| --- | --- | --- | --- |
| Syntax Highlighting | Hugo Chroma | Done | 12 built-in light & dark themes |
| Math Equations | KaTeX | Done | Supports `% left` & tap-to-copy |
| Diagrams | Mermaid / flowchart.js | Done | Panzoom lightbox on tap |

---

## Horizontal Rule & Footnote

Above is a horizontal rule, and here is a footnote reference[^1].

[^1]: Footnote content rendered cleanly at the bottom of the article.
