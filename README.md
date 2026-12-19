# mariasaavedra.github.io

Personal blog, built with [Eleventy](https://www.11ty.dev/) (v3, ESM) using [MDX](https://mdxjs.com/) as the template language. Deployed to GitHub Pages at https://mariasaavedra.github.io/.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm start` | Dev server with live reload |
| `npm run build` | Build the site into `_site/` |

## Structure

```
eleventy.config.ts     Eleventy config (TS): MDX + TS/TSX extensions, posts collection, dirs
src/
  index.11ty.tsx       Home page (TSX), lists all posts; registers its own schema
  css/style.css        Site styles (copied to _site/css as-is)
  posts/               One .mdx file per article
    posts.json         Directory data: layout, `posts` tag, series name
  _includes/
    base.11ty.tsx      Base HTML layout (TSX)
    post.11ty.tsx      Article layout (TSX, wraps base)
  _schemas/            Zod content contracts (page, post) + validate helper
  _types/eleventy.ts   Eleventy-generated types (page, collection item)
  posts/posts.11tydata.js  Registers the post schema for everything in posts/
.github/workflows/
  deploy.yml           Builds and deploys to GitHub Pages on push to main
```

## How MDX is wired up

`eleventy.config.ts` (loaded via `tsx`) registers `mdx` and `11ty.{jsx,ts,tsx}` template formats; `npm run typecheck` runs `tsc`. Each file is compiled with `@mdx-js/mdx` (with `remark-gfm` for tables) and rendered to static HTML with `react-dom/server`. There's no client-side React.

- Front matter and the data cascade are available inside MDX as `props`, e.g. `props.collections.posts`.
- Components can be defined inline in an `.mdx` file with `export function`.
- Layouts are TypeScript/JSX templates (`*.11ty.tsx`, rendered via `tsx`) that receive the rendered MDX as `data.content`.

## Writing a post

Add a file to `src/posts/`, e.g. `src/posts/my-post.mdx`:

```mdx
---
title: My post title
subtitle: One-line summary.
topic: React Performance
order: 5
---

Post content in Markdown. JSX works too.
```

It's published at `/posts/my-post/`. `order` controls the order on the home page (ascending); it must be unique, but gaps are fine.

## Content schemas

Zod schemas in `src/_schemas/` are the single source of truth; types come from `z.infer`. They are registered via `eleventyDataSchema`: for posts, in a directory data file (`posts.11tydata.js`, a shim because Eleventy can't discover `.ts` data files), so individual posts don't reference them; for the index, in its own `data` export. To add a field, edit `post.ts`.

- **Runtime**: invalid data fails the build with the file and property. The `posts` collection builder also validates, since collections are built *before* `eleventyDataSchema` runs, and rejects duplicate `order` values.
- **Compile time**: layout parameter types are trust, not a guarantee; they are only sound because the schema ran first. MDX files are not type-checked.
- Validation never replaces Eleventy's data: no defaults, coercion or transforms are applied.
- `npm run typecheck` runs in CI before the build.

Gotchas: in MDX, a bare `{` or `<` in prose is parsed as JSX, so put code in backticks or escape the character.

## Deployment

Pushing to `main` triggers [deploy.yml](.github/workflows/deploy.yml), which runs `npm ci` and `npm run build` and publishes `_site/`.

One-time setup: in the repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
