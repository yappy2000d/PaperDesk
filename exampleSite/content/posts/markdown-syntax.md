+++
title = 'Markdown Syntax'
date = 2026-12-16T09:00:00+08:00
description = 'Headings, emphasis, alerts, lists, tables, and footnotes: how standard Markdown looks in this theme.'
categories = ['Features']
tags = ['Markdown', 'Typography']
+++

## Headings

The post title is the first level, so headings in the text start at the second.

### Third Level

#### Fourth Level

##### Fifth Level

###### Sixth Level

## Text

Text can be **bold**, *italic*, ***both***, or ~~struck through~~. Inline code looks like `git status`.

Links lead [to another post](/posts/code-blocks) or [to another site](https://gohugo.io/). Plain addresses such as https://gohugo.io/ become links as well.

## Blockquotes

> Simplicity is prerequisite for reliability.
>
> — Edsger W. Dijkstra

> Quotes can contain other elements:
>
> - a list,
> - `code`,
>
> > or another quote.

## Alerts

Quotes that start with a type in brackets become alerts, as on GitHub:

```markdown
> [!TIP]
> Alerts make a sentence stand out.
```

> [!NOTE]
> Background that is good to know.

> [!TIP]
> A way to do something better or faster.

> [!IMPORTANT]
> Something readers must know to succeed.

> [!WARNING]
> Something that needs attention right away.

> [!CAUTION]
> An action that may lose data, such as `git reset --hard`.

A title replaces the name of the type. With `-` after the bracket the alert starts folded, with `+` it starts open. GitHub shows neither of these:

```markdown
> [!NOTE]- Why does this work?
> Because Hugo passes alerts on to the theme.
```

> [!NOTE]- Why does this work?
> Because Hugo passes alerts on to the theme.

## Lists

### Unordered

- Fruit
  - Apple
  - Orange
- Vegetables
  - Carrot

### Ordered

1. Write
2. Edit
   1. Check the facts
   2. Check the spelling
3. Publish

### Tasks

- [x] Write the draft
- [x] Add a cover image
- [ ] Publish

### Definitions

Slug
: The last part of a post's address.

Front matter
: The settings at the top of a content file.

## Tables

| Left | Center | Right |
| :--- | :---: | ---: |
| Text | Text | 1 |
| `code` | **bold** | 20 |
| [Link](/posts) | *italic* | 300 |

Wide tables scroll sideways instead of stretching the page.

## Horizontal Rule

Three dashes draw a line:

---

## Footnotes

A footnote keeps details out of the way.[^1] A second one can be longer.[^long]

[^1]: The arrow leads back to the text.
[^long]: Footnotes may contain `code` and [links](/posts).
