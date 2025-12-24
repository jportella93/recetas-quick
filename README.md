# Recetas quick

A collection of recipes without ads or any other BS.

Following the JAM-stack architecture, made with [gatsby-starter-netlify-cms](https://github.com/netlify-templates/gatsby-starter-netlify-cms)

## Deploy (Cloudflare Pages)

- **Framework preset**: Gatsby
- **Build command**: `yarn build`
- **Build output directory**: `public`
- **Node version**: 18+ (Cloudflare Pages default Node 18/20 is fine)

## Local development

```bash
yarn install
yarn develop
```

## CMS (/admin)

This repo includes **Decap CMS** at `/admin` for portfolio/demo purposes.

- **Current backend**: `test-repo` (sandbox; edits are **not** committed back to git)
- **If you want real editing**: switch the CMS backend in `static/admin/config.yml` (e.g. GitHub/GitLab) and configure auth for your host.
