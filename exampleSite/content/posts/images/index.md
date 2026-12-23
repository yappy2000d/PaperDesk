+++
title = 'Images'
date = 2026-12-08T11:00:00+08:00
description = 'Cover images, captions, display sizes, and the lightbox.'
cover = 'bryce-canyon.jpg'
coverPosition = '50% 45%'
categories = ['Features']
tags = ['Images', 'Markdown']
+++

The picture above is this post's cover. It also appears on its card and when the post is shared.

## Captions

The text in quotes becomes the caption. Click the picture to zoom in, and drag to move around:

```markdown
![Eroded slopes](bryce-canyon.jpg "Bryce Canyon National Park, Utah")
```

![Eroded slopes](bryce-canyon.jpg "Bryce Canyon National Park, Utah")

## Display Size

Hugo's `figure` shortcode shows a picture at a smaller width. The lightbox still opens it at full size, and the caption may contain Markdown:

```text
{{</* figure src="bryce-canyon.jpg" width="360" alt="Eroded slopes" caption="A caption with **Markdown**" */>}}
```

{{< figure src="bryce-canyon.jpg" width="360" alt="Eroded slopes" caption="A caption with **Markdown**" >}}

## Focal Point

Covers are cropped to 5:2. Set `coverPosition` to choose the part that stays in view, for example `50% 45%` or `top`.

*Photo: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bryce_Canyon_National_Park._(31661169271).jpg), CC0.*
