# bodrulamin.com

Personal site of Bodrul Amin. Next.js 16, TypeScript, Tailwind CSS 4, fully static.

```bash
npm install
npm run dev     # http://localhost:3000, shows placeholders and draft notes
npm run build   # static export to out/
```

## Updating content

Everything on the site comes from `src/content/`. Components never hold copy.

| File | What it controls |
|---|---|
| `profile.ts` | Name, headline, intro, email, links, "open to opportunities" status, contact form endpoint |
| `experience.ts` | Career timeline, education, certificates |
| `projects.ts` | Case studies (written as design docs) and the "other work" list |
| `expertise.ts` | Technical expertise groups |
| `notes/*.md` | Engineering notes. The file name is the URL. `draft: true` keeps a note off the live site |

### Placeholders

Facts that aren't known yet are written as `todo("what is needed")`. In `npm run dev` each one
shows as a yellow **Needs input** box; the production build hides them, so a placeholder never
goes live. List them all with:

```bash
grep -rn 'todo(' src/content
```

### Screenshots

`public/work/` holds screenshots from demo tenants with made-up data. Never use a customer's
screen, and never name a client that revolop.com keeps anonymous.

### Resume

`public/Bodrul_Amin_resume.pdf` is what the Download resume buttons serve. Replace the file to update it.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to the
`gh-pages` branch with the custom domain bodrulamin.com. DNS is on Cloudflare: four A records for the
apex pointing at GitHub Pages and a `www` CNAME to `bodrulamin.github.io`, all DNS only (not proxied).
