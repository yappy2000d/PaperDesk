+++
title = 'Rich Content'
date = 2026-12-06T09:00:00+08:00
description = "Hugo's built-in shortcodes: collapsible sections, embedded videos, and more."
categories = ['Features']
tags = ['Shortcodes', 'Markdown']
+++

Hugo comes with shortcodes for things that Markdown has no syntax for. They work in this theme without any setup.

## Collapsible Section

```text
{{</* details summary="Show the answer" */>}}
The answer is **42**.
{{</* /details */>}}
```

{{< details summary="Show the answer" >}}
The answer is **42**.
{{< /details >}}

## YouTube

```text
{{</* youtube 0RKpf3rK57I */>}}
```

{{< youtube 0RKpf3rK57I >}}

The example site turns on `privacy.youtube.privacyEnhanced`, so YouTube sets no cookies until a reader plays the video.

## More Shortcodes

The [figure shortcode](/posts/images#display-size) is shown with the other images. Hugo's documentation lists [all built-in shortcodes](https://gohugo.io/shortcodes/).
