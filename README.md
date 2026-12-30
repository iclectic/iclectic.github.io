# ibimbraide.com

The personal site of Ibim Braide. It is a static Next.js export, served by GitHub Pages.

## Run it

```bash
npm ci
npm run dev
```

## Check it

```bash
npm run check
```

This runs the linter, the type checker, the tests, the static export, and a check of every page and internal link in
`out/`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/` | All facts on the site: projects, talks, contributions, communities, and the objects on the home page |
| `src/components/table/` | The home page table |
| `src/lib/arrange.ts` | Where objects go in each arrangement, as pure functions |
| `content/writing/` | Articles written by Ibim, in MDX |
| `docs/` | Design system, content rules, evidence register and maintenance programme |
| `archive/` | Unpublished material from the earlier site |

A push to `main` publishes the site through `.github/workflows/nextjs.yml`. Work on a branch and open a pull request.
