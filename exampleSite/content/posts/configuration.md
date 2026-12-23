+++
title = 'Configuration'
date = 2026-12-20T14:30:00+08:00
description = 'The settings most sites change first: menu, colors, home page, and what each article shows.'
categories = ['Guide']
tags = ['Hugo', 'Configuration']
+++

All settings go in `hugo.toml`. Every one of them is optional, and the [example file](https://github.com/yappy2000d/PaperDesk/blob/main/exampleSite/hugo.toml) lists them all with their defaults.

## Menu

Without a menu, the sidebar links to Posts, Series, Categories, Tags, and About. Define `menus.main` to choose your own links:

```toml
[[menus.main]]
  name = 'Posts'
  pageRef = '/posts'
  weight = 10
  [menus.main.params]
    icon = 'file'

[[menus.main]]
  name = 'GitHub'
  url = 'https://github.com/'
  weight = 20
  [menus.main.params]
    icon = 'github'
```

Icons: `home`, `file`, `book-open`, `layers`, `grid`, `tag`, `user-circle`, `search`, `link`, `globe`, `mail`, `github`, `x`, `instagram`, `linkedin`.

## Appearance

```toml
[params]
  defaultTheme = 'auto'         # 'auto' follows the device; or 'light', 'dark'
  dateFormat = '2006-01-02'     # or ':date_long' for the site's language

  [params.style]
    accentLight = '#35508f'
    accentDark = '#a9bdf0'
    rounded = true              # false for square corners
```

### Hero

The banner on the home page takes a color or an image for each theme. `blur` and `fog` soften an image behind the text:

```toml
[params.hero.light]
  image = '/img/desk.jpg'
  blur = '8px'
  fog = 'rgba(250, 248, 245, 0.45)'
```

## Articles

```toml
[params.posts]
  perPage = 10
  metaMode = 'no-tags'          # 'all', 'no-tags', 'priority', 'date-only'
  showCover = true
  showToc = true
  showFloatingToc = true        # beside the text on wide screens
  showReadingTime = true
  showUpdated = true            # the lastmod date, if it differs
  showRelated = true
  relatedCount = 3
```

The `show…` settings can also be set in the front matter of a single post.

## Comments

Comments are stored in the GitHub Discussions of a repository. Enter it on [giscus.app](https://giscus.app/) and copy the values it shows:

```toml
[params.comments.giscus]
  repo = 'user/repo'
  repoId = 'R_...'
  category = 'Announcements'
  categoryId = 'DIC_...'
```

Nothing is loaded from giscus until a reader scrolls near the comments.

## Turning Features Off

```toml
[params]
  search = false                # removes the search button and its index
  math = false                  # leaves $ signs alone
  showSuggest = false           # hides the Suggest card on the home page
```
