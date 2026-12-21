+++
title = 'Getting Started with PaperDesk'
date = 2026-12-10T09:00:00+08:00
draft = false
description = 'An overview of how content, permalinks, and theme parameters are organized in PaperDesk.'
categories = ['Guide']
tags = ['Hugo', 'Setup']
+++

PaperDesk separates **Posts**, **Series**, and **Pages** cleanly under `content/`:

- `content/posts/` for standalone articles and notes
- `content/series/<series-name>/` for ordered multi-part series
- `content/pages/about.md` for your profile page

Configure `[permalinks.page]` in `hugo.toml` to shift section URLs up one level while keeping your source folders structured.
