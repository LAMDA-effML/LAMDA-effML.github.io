+++
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
date = {{ .Date }}
authors = ["Author One", "Author Two"]
author = "Author One, Author Two"
authorOnNewLine = true
ShowReadingTime = true
ShowToc = true
math = true
draft = true
summary = "A concise summary of this research post."

# [cover]
#   image = "img/cover.png"
#   alt = "Cover image description"
#   caption = "Figure 1: Caption for the cover image."
#   relative = true
+++

{{< socialBadges github="LAMDA-effML/repo-name" arxiv-index="2501.00000" >}}

**TL;DR:** Write a concise overview of the motivation, method, and key results here.

## Motivation

Introduce the background and problem setting. Inline math like $O(N \log N)$ and display math are supported:

$$
\mathcal{L}(\theta) = \mathbb{E}_{x \sim \mathcal{D}} \left[ \ell(f_\theta(x), y) \right]
$$

## Method

Explain the core idea and algorithm.

## Experiments

Present quantitative results and analysis.
