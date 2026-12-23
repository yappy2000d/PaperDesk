+++
title = 'Writing Posts'
date = 2026-12-18T10:00:00+08:00
description = 'Front matter, cover images, series, and the options you can set for a single post.'
categories = ['Guide']
tags = ['Hugo', 'Writing']
+++

## Front Matter

```text
+++
title = 'My Post'
date = 2026-12-18T10:00:00+08:00
description = 'Shown on cards, in search results, and in link previews.'
categories = ['Guide']
tags = ['Hugo', 'Writing']
+++
```

Without a `description`, cards show the beginning of the text.

## Options for One Post

| Key | Effect |
| --- | --- |
| `cover`, `coverPosition` | Cover image and the part of it to keep in view |
| `ai = true` | Shows an "AI" label next to the date |
| `math = false` | Leaves `$` signs alone |
| `summaryLength = 0` | Hides the summary and description on cards |
| `showToc = false` | Hides the table of contents |
| `showRelated = false` | Hides the related posts |
| `showReadingTime = false` | Hides the reading time |
| `lastmod` | Shows when the post was updated |
| `showComments = false` | Hides the comments |

## Cover Images

Turn the post into a folder and put the image next to its text:

```text
content/posts/my-post/
├── index.md
└── cover.jpg
```

Then set `cover = 'cover.jpg'`. Use a picture at least 1600 pixels wide, so that it stays sharp on high-density screens. [Images](/posts/images) shows the result.

## Series

Every folder in `content/series/` is a series. It needs an `_index.md` with the title and description. Its chapters are ordered by title, so start them with a number, or give each a `weight` in its front matter. Titles such as 第一章 and 第二章 need one:

```text
content/series/git-basics/
├── _index.md
├── 01-first-commit.md
└── 02-branches.md
```

Chapters link to the previous and next one, and end with a list of the whole series. See [Git Basics](/series/git-basics) for an example.

## Links to Other Posts

Link to the path of the content file, without the extension. Hugo turns it into the right address:

```markdown
[Code Blocks](/posts/code-blocks)
```

To have the build fail when the target is missing, use a shortcode instead:

```text
[Code Blocks]({{</* relref "/posts/code-blocks" */>}})
```
