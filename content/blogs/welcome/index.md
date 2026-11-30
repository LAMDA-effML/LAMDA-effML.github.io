+++
title = "Welcome to LAMDA-effML Research Blog"
date = 2026-11-30T15:00:00+08:00
authors = ["LAMDA-effML"]
author = "LAMDA-effML"
authorOnNewLine = true
ShowReadingTime = true
ShowToc = true
math = true
draft = false
summary = "Welcome to the research blog of LAMDA-effML at Nanjing University. This starter post demonstrates Markdown, LaTeX math, code blocks, and academic shortcodes."
+++

{{< socialBadges github="LAMDA-effML/LAMDA-effML.github.io" >}}

Welcome to the research blog of **LAMDA-effML**, the Efficient ML team within the LAMDA Group at Nanjing University. We share research blogs, technical deep-dives, and open-source releases covering efficient LLMs, speculative decoding, reinforcement learning, and AI infrastructure.

## Supported Features for Research Posts

This blog is powered by [Hugo](https://gohugo.io/) and [PaperMod](https://github.com/adityatelange/hugo-PaperMod), configured for academic writing out of the box.

### 1. LaTeX Mathematics

Both inline math such as $\text{Speedup} = \frac{T_{\text{AR}}}{T_{\text{spec}}}$ and display equations are rendered via KaTeX:

$$
\mathbb{E}[\tau] = \frac{1 - \alpha^{\gamma + 1}}{1 - \alpha}, \qquad \alpha \in (0, 1)
$$

### 2. Syntax-Highlighted Code Blocks

```python
import torch

def acceptance_rate(p_target: torch.Tensor, p_draft: torch.Tensor) -> torch.Tensor:
    return torch.clamp(p_target / p_draft.clamp(min=1e-9), max=1.0)
```

### 3. Tables & Figures

| Component | Purpose |
| :--- | :--- |
| `content/blogs/<slug>/index.md` | Blog post Markdown content |
| `content/blogs/<slug>/img/` | Co-located figures and demos |
| `socialBadges` shortcode | arXiv, GitHub, HuggingFace, and Demo badges |
| `image` / `two_images` shortcodes | Captioned single or side-by-side figures |

### 4. Publishing Workflow

Create a new post locally with:

```bash
hugo new blogs/my-research-post/index.md
```

Once `draft = false` is set and pushed to `main`, GitHub Actions automatically builds and deploys the updated site to GitHub Pages.
