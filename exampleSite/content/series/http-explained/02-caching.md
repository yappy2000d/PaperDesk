+++
title = '02 Caching'
date = 2026-12-13T10:00:00+08:00
description = 'Why the second visit is faster, and how servers control what browsers keep.'
categories = ['Web']
tags = ['HTTP', 'Performance']
+++

The fastest request is the one that is never sent.

## Freshness

The `Cache-Control` header tells the browser how long it may reuse a response:

```http
Cache-Control: public, max-age=31536000, immutable
```

| Directive | Meaning |
| --- | --- |
| `max-age=60` | Fresh for 60 seconds |
| `no-cache` | Keep it, but check with the server before each use |
| `no-store` | Do not keep it at all |
| `immutable` | Will not change while it is fresh |

## Validation

Once a response is stale, the browser asks whether its copy is still good. The server compares the `ETag` and can answer without sending the file again:

```http
GET /logo.svg HTTP/1.1
Host: example.com
If-None-Match: "a1b2c3"
```

```http
HTTP/1.1 304 Not Modified
ETag: "a1b2c3"
```

## Fingerprints

Long cache times are safe when the address changes with the content. Hugo can put a hash into file names:

```go-html-template
{{ $css := resources.Get "css/main.css" | fingerprint }}
<link rel="stylesheet" href="{{ $css.RelPermalink }}">
```

A new version gets a new name, so no visitor is stuck with the old file.
