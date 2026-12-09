# LAMDA-effML Research Blog

Source repository for [LAMDA-effML.github.io](https://lamda-effml.github.io/), the research blog of the Efficient ML team within LAMDA Group at Nanjing University.

Built with [Hugo](https://gohugo.io/) and the [PaperMod](https://github.com/adityatelange/hugo-PaperMod) theme, supporting Markdown, LaTeX math (KaTeX), code highlighting, and academic blog shortcodes.

## Local Development

1. Install [Hugo Extended](https://gohugo.io/installation/) (v0.158+ required by PaperMod; CI uses v0.170.1):
   ```bash
   brew install hugo
   ```
2. Clone this repository with submodules:
   ```bash
   git clone --recurse-submodules https://github.com/LAMDA-effML/LAMDA-effML.github.io.git
   cd LAMDA-effML.github.io
   ```
   If you already cloned without `--recurse-submodules`:
   ```bash
   git submodule update --init --recursive
   ```
3. Start the local preview server (including drafts):
   ```bash
   hugo server -D
   ```
   Open `http://localhost:1313/` in your browser.

## Publishing a New Blog Post

1. Create a new page bundle under `content/blogs/`:
   ```bash
   hugo new blogs/my-post-slug/index.md
   ```
2. Put images or figures for the post inside `content/blogs/my-post-slug/img/` and reference them with relative paths (e.g. `img/fig1.png`).
3. Write the post in Markdown. Available shortcodes:
   - `{{< socialBadges github="LAMDA-effML/repo" arxiv-index="2501.00000" huggingface="https://..." demo="https://..." >}}`
   - `{{< image src="img/fig1.png" alt="Figure 1" width="80%" title="Figure 1: Caption with $math$." >}}`
   - `{{< two_images src1="img/a.png" width1="45%" src2="img/b.png" width2="45%" title="Comparison." >}}`
   - `{{< justify >}} ... {{< /justify >}}` and `{{< center >}} ... {{< /center >}}`
4. Set `draft = false` in the front matter when ready to publish.
5. Push to the `main` branch (or merge a PR into `main`). GitHub Actions automatically builds and deploys the site to GitHub Pages.

## Publishing a Standalone HTML Post

A self-contained HTML page (e.g. a custom interactive blog) can be served as-is, bypassing Hugo's Markdown rendering. Example: `/blogs/specrua/`.

1. Put the page and every file it references under `static/blogs/<slug>/`, with the page renamed to `index.html`. Files in `static/` are copied verbatim (no templates, no minification). Avoid CDN-only dependencies so the page works from mainland China; vendor them under `static/blogs/<slug>/vendor/` instead.
2. Create a listing entry `content/blogs/<slug>/index.md` with front matter only (`title`, `date`, `authors`, `summary`, `cover.image = "/blogs/<slug>/cover.png"`) plus:
   ```toml
   [build]
   render = "link"
   ```
   The entry then shows up on the home page, the blog list, RSS and the sitemap, linking to `/blogs/<slug>/`, while Hugo does not render a page that would overwrite the static `index.html`.
3. Keep working files (drafts, PDFs, screenshots) out of `content/` and `static/`; `_drafts/` is git-ignored for this purpose.
