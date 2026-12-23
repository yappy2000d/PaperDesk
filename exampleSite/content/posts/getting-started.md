+++
title = 'Getting Started'
date = 2026-12-22T09:00:00+08:00
description = 'Install PaperDesk, create your first post, and learn where each kind of content goes.'
categories = ['Guide']
tags = ['Hugo', 'Setup']
+++

PaperDesk needs Hugo `0.158.0` or newer. Check your version with `hugo version`.

## Create a Site

```bash
hugo new site my-blog
cd my-blog
git init
git submodule add https://github.com/yappy2000d/PaperDesk themes/PaperDesk
```

Then copy [`exampleSite/hugo.toml`](https://github.com/yappy2000d/PaperDesk/blob/main/exampleSite/hugo.toml) over your own `hugo.toml`, set `theme = 'PaperDesk'`, and remove the `themesDir` line.

## Write a Post

```bash
hugo new content posts/hello-world.md
hugo server --buildDrafts
```

New posts start as drafts. Remove `draft = true` when a post is ready.

The sidebar also links to a profile page and to the series, so create both:

```bash
hugo new content pages/about.md
hugo new content series/_index.md
```

## Where Content Goes

| Folder | Content |
| --- | --- |
| `content/posts/` | Standalone articles |
| `content/series/<name>/` | Chapters of a series, ordered by title; needs an `_index.md` |
| `content/pages/about.md` | Your profile page |

The `[permalinks]` section in the example settings leaves `posts`, `series`, and `pages` out of the addresses, so this post is at `/getting-started/`.

## Next Steps

- [Configuration](/posts/configuration) lists the settings.
- [Writing Posts](/posts/writing-posts) covers covers, series, and the options of a single post.
