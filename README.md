# PaperDesk — Minimalist Hugo Theme

A paper-inspired Hugo theme built for technical notes, multi-part series, and personal writing, featuring a mobile-first bottom deck and an adaptive desktop sidebar.

![Theme Preview](images/preview.png)

## Features

### Mobile-First Experience
- **Full-Bleed Customizable Hero**: Centered avatar, bio, and edge-to-edge divider with independent light/dark background color, image, blur, and fog settings.
- **Auto-Hiding Bottom Navigation**: Three-button bottom bar (`Home`, `Drawer`, `About`) that hides on scroll down and reappears on scroll up.
- **Swipe-to-Fullscreen Navigation Deck**: Compact height on open; swipe up to expand fullscreen and reveal `Series` and `Categories` while keeping `Pages` pinned at the bottom for one-handed reach.

| Mobile Home | Mobile Fullscreen Deck |
| --- | --- |
| ![Mobile Home](images/mobile.png) | ![Mobile Fullscreen Deck](images/mobile-deck.png) |

### Desktop Adaptive Sidebar
- **Two-Stage Responsive Behavior**:
  - `900px – 1279px`: Collapsed `64px` icon rail by default; hover to expand or click **Pin** to lock open.
  - `>= 1280px`: Pinned open by default; click **Pin** anytime to collapse back to the `64px` rail.
- **Light & Dark Mode**: Automatically follows browser `prefers-color-scheme` until manually toggled.

### Series & Content Organization
- **Folder-Based Series**: Organize chapters inside `content/series/<name>/` with title-based ordering (`01 ...`, `02 ...`), automatic `Created` & `Update` timestamps, collapsible chapter TOC, series path breadcrumb (`Series/Chapter`), and bottom chapter navigation.
- **Infinite-Scroll Posts**: Reverse-chronological post cards with 5:2 WebP cover thumbnails (with `coverPosition` focal-point adjustment), `description` or configurable character-limit excerpts (`summaryLength = 0` to hide), and `metaMode` (`all`, `no-tags`, `priority`, `date-only`).
- **Categories & Tags**: Count-sorted category list and alphabet-grouped, instant-filterable tag pills.

![Series View](images/series.png)

### Technical Writing & Media
- **Code Blocks**: Powered by Hugo Chroma with 12 built-in light & dark themes (`syntaxLight` / `syntaxDark`), optional `{title="...", linenos=true, hl_lines=[...], wrap=true}`, and one-click copy.
- **LaTeX (KaTeX)**: Auto-rendered in articles, descriptions, and excerpts; supports `% left` on the first line of `$$ ... $$` for single-equation left alignment and tap-to-copy raw TeX source.
- **Diagrams & Images**: Native `mermaid`, `flowchart`, and `flow` code fences with theme-aware colors, Medium-style image captions (`![alt](img.jpg "caption")`), lazy loading, and a unified **Panzoom** lightbox (pinch/wheel zoom, drag-to-pan, and back-button interception).

![Technical Post](images/article.png)

## Quick Start

Requires **Hugo Extended `>= 0.146.0`**.

```bash
git clone <your-repo-url> themes/theme
hugo server --source exampleSite --themesDir ../..
```

## Configuration

See [`exampleSite/hugo.toml`](exampleSite/hugo.toml) for all available options:

```toml
[params]
  recentCount = 5
  recentSections = ['posts', 'series']
  recentSummaryLength = 80
  recentMeta = 'priority' # 'priority' | 'all' | 'date-only' | 'none'
  profileUrl = '/about/'

  [params.code]
    syntaxLight = 'github'      # github, gruvbox-light, catppuccin-latte, ...
    syntaxDark = 'github-dark'  # github-dark, gruvbox, catppuccin-mocha, ...

  [params.posts]
    perPage = 10
    metaMode = 'no-tags'        # 'all' | 'no-tags' | 'priority' | 'date-only'
    showCover = true
    showToc = true
```
