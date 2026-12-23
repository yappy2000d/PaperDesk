+++
title = 'Code Blocks'
date = 2026-12-14T09:00:00+08:00
description = 'Syntax highlighting with file names, line numbers, highlighted lines, and wrapping.'
categories = ['Features']
tags = ['Code', 'Markdown']
+++

Code is highlighted when the site is built, so it needs no JavaScript. The button in the corner copies the code.

## Basic Block

```python
def fibonacci(n: int) -> int:
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

## File Name & Line Numbers

Options go in braces after the language, as in ` ```cpp {title="binary_search.cpp" linenos=true} `:

```cpp {title="binary_search.cpp" linenos=true}
#include <vector>

int binary_search(const std::vector<int>& values, int target) {
    int left = 0;
    int right = static_cast<int>(values.size()) - 1;
    while (left <= right) {
        int middle = left + (right - left) / 2;
        if (values[middle] == target) return middle;
        if (values[middle] < target) left = middle + 1;
        else right = middle - 1;
    }
    return -1;
}
```

## Highlighted Lines

Use `hl_lines` to point at the lines that matter:

```go {title="main.go" linenos=true hl_lines=[6,7]}
package main

import "fmt"

func main() {
	name := "PaperDesk"
	fmt.Printf("Hello, %s!\n", name)
}
```

## Wrapping Long Lines

Long lines scroll sideways. With `wrap=true` they wrap instead:

```bash {wrap=true}
hugo server --buildDrafts --disableFastRender --navigateToChanged --bind 0.0.0.0 --baseURL http://localhost:1313/
```

## More Languages

```json {title="package.json"}
{
  "name": "example",
  "private": true,
  "scripts": { "build": "hugo --minify" }
}
```

```diff
- syntaxLight = 'github'
+ syntaxLight = 'catppuccin-latte'
```

## Changing the Colors

Twelve color themes are included. Pick one for each mode:

```toml
[params.code]
  syntaxLight = 'github'
  syntaxDark = 'github-dark'
```

Available: `github`, `github-dark`, `gruvbox-light`, `gruvbox`, `catppuccin-latte`, `catppuccin-mocha`, `nord`, `tokyonight-day`, `tokyonight-night`, `solarized-light`, `solarized-dark`, `onedark`.
