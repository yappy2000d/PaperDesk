+++
title = 'Math Typesetting'
date = 2026-12-12T09:00:00+08:00
description = 'Write inline math such as $e^{i\pi} + 1 = 0$ and display equations with KaTeX.'
lastmod = 2026-12-21T09:00:00+08:00
categories = ['Features']
tags = ['LaTeX', 'Markdown']
+++

Hugo renders formulas with [KaTeX](https://katex.org/) when the site is built, so they need no JavaScript. Click a formula to copy its source.

## Inline Math

Put a formula between dollar signs: the roots of $ax^2 + bx + c = 0$ depend on the discriminant $\Delta = b^2 - 4ac$.

## Display Math

Two dollar signs put a formula on its own line:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Sums, integrals, and matrices:

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \qquad \int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

$$
\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
\begin{pmatrix} x \\ y \end{pmatrix}
$$

## Left Alignment

Display formulas are centered. Start one with the comment `% left` to align it with the text:

```latex
$$
% left
\begin{aligned}
(a + b)^2 &= (a + b)(a + b) \\
          &= a^2 + 2ab + b^2
\end{aligned}
$$
```

$$
% left
\begin{aligned}
(a + b)^2 &= (a + b)(a + b) \\
          &= a^2 + 2ab + b^2
\end{aligned}
$$

## Turning It Off

Set `math = false` in a post that uses many dollar signs, or in `[params]` for the whole site.
