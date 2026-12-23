+++
title = '01 Requests & Responses'
date = 2026-12-11T10:00:00+08:00
description = 'The anatomy of an HTTP exchange: methods, headers, and status codes.'
categories = ['Web']
tags = ['HTTP', 'Basics']
+++

Every page load is a series of questions and answers. The browser asks, the server replies.

## A Simple Exchange

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: GET /posts/
  S-->>B: 200 OK, the page
  B->>S: GET /css/style.css
  S-->>B: 200 OK, the stylesheet
```

You can look at the response headers yourself:

```bash
curl -I https://example.com/
```

## Methods

| Method | Purpose |
| --- | --- |
| `GET` | Read something |
| `POST` | Send data, for example a form |
| `PUT` | Replace something |
| `DELETE` | Remove something |

A `GET` request should not change anything on the server, so browsers may repeat it freely.

## Status Codes

The first digit tells the kind of answer:

- **2xx**: it worked. `200 OK`
- **3xx**: look elsewhere, or use your copy. `301 Moved Permanently`, `304 Not Modified`
- **4xx**: the request was wrong. `404 Not Found`
- **5xx**: the server failed. `500 Internal Server Error`
