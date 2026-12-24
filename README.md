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
  - `768px – 1279px`: Collapsed `64px` icon rail by default; hover to expand or click **Pin** to lock open.
  - `>= 1280px`: Pinned open by default; click **Collapse** anytime to shrink it to the `64px` rail.
- **Light & Dark Mode**: Automatically follows browser `prefers-color-scheme` until manually toggled.

### Series & Content Organization
- **Folder-Based Series**: Organize chapters inside `content/series/<name>/` with ordering by title (`01 ...`, `02 ...`) or by `weight`, automatic `Created` & `Updated` timestamps, collapsible chapter TOC, a link to the series above the title, and bottom chapter navigation.
- **Infinite-Scroll Posts**: Reverse-chronological post cards with 5:2 WebP cover thumbnails (with `coverPosition` focal-point adjustment), `description` or configurable character-limit excerpts (`summaryLength = 0` to hide), and `metaMode` (`all`, `no-tags`, `priority`, `date-only`).
- **Categories & Tags**: Count-sorted category list and alphabet-grouped, instant-filterable tag pills.

![Series View](images/series.png)

### Finding & Sharing Posts
- **Search**: Press `/`, or use the button in the sidebar or the mobile deck. The index is built with the site, loads on first use, and needs no server.
- **Table of Contents**: Collapsible above the article; from `1536px` it moves beside the text and follows the section being read.
- **Related Posts**: Up to three posts that share a tag, below each article (`showRelated = false` to hide).
- **Section Links**: Point at a heading and click `#` to copy the address of that section.
- **Comments**: Optional, stored in GitHub Discussions through [giscus](https://giscus.app/).
- **Link Previews**: Open Graph tags with the post's cover, or `params.image` for pages without one.

### Technical Writing & Media
- **Code Blocks**: Powered by Hugo Chroma with 12 built-in light & dark themes (`syntaxLight` / `syntaxDark`), optional `{title="...", linenos=true, hl_lines=[...], wrap=true}`, and one-click copy.
- **LaTeX (KaTeX)**: Rendered when the site is built, in articles, descriptions, and excerpts, so readers download no math script; supports `% left` on the first line of `$$ ... $$` for single-equation left alignment and tap-to-copy raw TeX source.
- **Alerts & Folding**: GitHub alerts (`> [!WARNING]`) with translated titles, optionally foldable (`> [!NOTE]- Title`), and styled `details` sections.
- **Diagrams & Images**: Native `mermaid`, `flowchart`, and `flow` code fences with theme-aware colors, Medium-style image captions (`![alt](img.jpg "caption")`), display widths through Hugo's `figure` shortcode, lazy loading, and a unified **Panzoom** lightbox (pinch/wheel zoom, drag-to-pan, and back-button interception).

![Technical Post](images/article.png)

## Quick Start

Requires **Hugo `>= 0.158.0`**.

```bash
git clone <your-repo-url> themes/theme
cd themes/theme
hugo server --source exampleSite --themesDir ../..
```

## Configuration

See [`exampleSite/hugo.toml`](exampleSite/hugo.toml) for all available options:

Every setting is optional. The ones most sites change first:

| Setting in `[params]` | Default | Effect |
| --- | --- | --- |
| `defaultTheme` | `'auto'` | Follows the device, or always starts `'light'` / `'dark'`; readers can still switch |
| `dateFormat` | `'2006-01-02'` | A Go layout, or `':date_long'` for the site's language |
| `search`, `math` | `true` | Turn search or KaTeX off |
| `showSuggest`, `suggest` | `true` | The link card on the home page |
| `recentCount`, `recentSections`, `recentMeta` | `5`, posts and series, `'priority'` | The Recent card on the home page |
| `style.accentLight`, `style.accentDark` | | Accent color for each theme |
| `style.rounded` | `true` | `false` for square corners |
| `code.syntaxLight`, `code.syntaxDark` | `'github'`, `'github-dark'` | Code colors |
| `posts.perPage`, `posts.metaMode` | `10`, `'no-tags'` | Post lists |
| `posts.showCover`, `showToc`, `showFloatingToc`, `showReadingTime`, `showUpdated`, `showRelated`, `showComments` | `true` | Parts of an article; also per post in the front matter |
| `comments.giscus` | | Repository for comments, see [Configuration](exampleSite/content/posts/configuration.md) |
| `posts.relatedCount` | `3` | Number of related posts; series chapters only show them with `showRelated = true` |

The sidebar shows the theme's own sections unless the site defines `menus.main`; each entry can choose an `icon` in its `params`. See [Configuration](exampleSite/content/posts/configuration.md) for an example.

### Languages

The interface follows your site's `locale`: English and Traditional Chinese (`zh-tw`) are included. To add a language or change a wording, copy [`i18n/en.toml`](i18n/en.toml) to `i18n/<locale>.toml` in your site.

### AI Label

Set `ai = true` in a post's front matter to tell readers that AI was used. A small "AI" label then appears next to the date, in the article and in post lists.

### Search & Performance

Every page gets a meta description from its `description`, its opening text, or `params.description`. These files need a switch in your site's own `hugo.toml`, because Hugo does not take these settings from a theme:

```toml
enableRobotsTXT = true             # /robots.txt, pointing to the sitemap

[outputs]
  home = ['html', 'rss', 'llms']   # /llms.txt, an optional index for language models
  page = ['html', 'markdown']      # index.md beside each page, its source text; /llms.txt then links to it
```

To state in `robots.txt` how AI may use your content, set a [content signal](https://contentsignals.org/). It covers search results, answers that quote the site, and training. It is a request, not a block:

```toml
[params]
  contentSignal = 'search=yes, ai-input=yes, ai-train=no'
```

The names of the CSS and JavaScript files change with their content, so browsers can keep them for a year. On Cloudflare Pages or Netlify, put this in `static/_headers` of your site:

```
/css/bundle.*
  Cache-Control: public, max-age=31536000, immutable
/js/main.*
  Cache-Control: public, max-age=31536000, immutable
```

Put the `avatar` image in `assets/` instead of `static/` (e.g. `assets/img/avatar.png`) to have it resized and converted to WebP.

### Colors & Shape

Colors, corner radii, fonts, and layout widths are CSS custom properties in [`assets/css/base/tokens.css`](assets/css/base/tokens.css). To restyle the theme, copy that file to the same path in your site and edit it. For the accent color and square corners, `params.style` is enough.

## License

[MIT](LICENSE)
