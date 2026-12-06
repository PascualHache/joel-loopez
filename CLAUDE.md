# Joel Loopez website

React + Vite SPA on Vercel, no backend. See the [README](README.md) for structure and theming.

## Content edited in Sanity

Part of the content is edited by the client in Sanity Studio and copied into
`src/data/sanity/*.json` at build time. To make another section editable,
follow [docs/sanity.md](docs/sanity.md) step by step: the Sanity project,
hosted Studio, Vercel env vars, Deploy Hook and webhook already exist and must
not be created again.

## Working here

- The owner merges PRs on GitHub and pulls `main` themselves: check the current
  branch before committing. Commit messages follow `[branch-name] …`.
- Ask before outward-facing steps: `npx sanity deploy`, writing to the Sanity
  dataset, or changing Vercel or Sanity settings.
