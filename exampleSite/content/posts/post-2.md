+++
title = 'Customizing Colors & Hero Fog'
date = 2026-12-12T14:30:00+08:00
draft = false
description = 'How to configure separate light and dark hero backgrounds, blur intensity, and syntax themes.'
categories = ['Guide']
tags = ['Hugo', 'Theming', 'CSS']
+++

You can customize the home Hero banner independently for light and dark modes in `hugo.toml`:

```toml
[params.hero.light]
  color = '#f3efe8'
  image = ''
  blur = '8px'
  fog = 'rgba(250, 248, 245, 0.45)'

[params.hero.dark]
  color = '#1f1e1b'
  image = ''
  blur = '8px'
  fog = 'rgba(22, 21, 20, 0.45)'
```

Code syntax highlighting also supports 12 built-in Chroma presets via `syntaxLight` and `syntaxDark`.
