## TechBlogs

#### *A curated collection of technology blog posts and tutorials*

---

### Overview

A thoughtfully organized collection of blog articles, tutorials, and resources covering software development, engineering, frameworks, DevOps practices, and more.

---

### Table of Contents

* [Introduction](#introduction)
* [Structure](#structure)
* [Usage](#usage)
* [License](#license)

---

### Introduction

`TechBlogs` collects high-quality technical content in one place—perfect for developers who want to explore best practices, deep dives, and learning resources without scouring multiple sites.

---

### Structure

* **content/github/iOS/** contains the original TechBlogs articles.
* **content/wordpress/** contains the imported articles and metadata in Markdown.
* **content/pages/** holds the page content, including the current privacy notice and terms.
* **theme/** and **tools/** provide the presentation, rendering, and validation code.
* **docs/** contains the generated GitHub Pages site and the images in **docs/assets/media/**.

### Usage

Run these commands from the repository root using Node 22 or newer and Python 3.9 or newer.

```sh
node build.mjs
python3 tools/verify.py
node preview.mjs
```

Open [the local site](http://127.0.0.1:4173/TechBlogs/). Press **Control+C** to stop. No external service, database, or package download is needed.

The site uses the Markdown parser [Marked 17.0.5](https://github.com/markedjs/marked) with its [bundled license](tools/vendor/marked-LICENSE.md). The builder writes static HTML for the GitHub Pages project path and uses relative links for offline browsing.

The original iOS articles are generated at both the directory URL and its sibling `.html` path. Both versions point to one canonical URL. Run `node tools/check-urls.mjs` to test all original routes locally or add `--live` to check GitHub Pages.

### License

The original TechBlogs material retains its [CC0 notice](LICENSE). Imported JaneshSwift articles, pages, and images retain their existing notices and are excluded from that dedication. See the [terms and credits](content/pages/terms-conditions.md). The [doubly linked list example](content/wordpress/doubly-linked-list-in-swift.md#mit-license) includes the Swift Algorithm Club MIT notice. The bundled Marked parser retains its own license.
