# Ramos

Portfolio site for Jesse Ramos's paintings. Built with [Astro](https://astro.build) as a fully static site, hosted on Cloudflare (Workers Static Assets), and edited through [Pages CMS](https://pagescms.org).

## Run it locally

Requires Node 22 or newer.

```bash
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # builds the site into ./dist
npm run preview    # builds, then serves ./dist the way Cloudflare will
```

The first build takes a minute or two because every painting is resized into several sizes and formats (AVIF, WebP, JPG). After that it's cached.

## Where things live

| What | Where |
| --- | --- |
| Paintings (one file each) | `src/content/paintings/*.md` |
| Painting photos | `src/content/paintings/images/` |
| About page text and portrait | `src/content/about/` |
| Name, email, footer links | `src/data/site.json` |
| Painting fields (schema) | `src/content.config.ts` |
| CMS settings | `.pages.yml` |
| Colors, fonts, spacing | `src/styles/global.css` |
| Signature (home page) | `src/assets/signature.svg` |
| "On a wall" drawing | `src/components/OnAWall.astro` |
| Pages | `src/pages/` (`/`, `/work`, `/work/<painting>`, `/about`) |

If you add or rename a painting field, change it in both `src/content.config.ts` and `.pages.yml`.

## Deploy to Cloudflare

### One-time: manual deploy from your machine

```bash
npx wrangler login
npm run deploy     # builds and uploads ./dist
```

Wrangler prints a `https://ramos.<your-subdomain>.workers.dev` URL. That's the link to send Jesse.

### Automatic deploys from GitHub (do this next)

This step matters because when Jesse saves a painting in the CMS, that save is a GitHub commit, and Cloudflare needs to rebuild on every commit.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**.
2. Pick `Venycio/Ramos`.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. Under the build's environment variables, set `SITE_URL` to the live URL (the workers.dev URL for now, the real domain later).

Every push to `main` then rebuilds and goes live in about two minutes.

## Set up the CMS (Pages CMS)

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub app on the `Ramos` repo when it asks.
3. Open the repo. It reads `.pages.yml` and shows three sections: **Paintings**, **About page** and **Site settings**.
4. Add Jesse as a collaborator on the GitHub repo (Settings → Collaborators), or invite him by email from Pages CMS so he doesn't need a GitHub account.

## How Jesse adds a painting

1. Open **app.pagescms.org** on your phone and sign in.
2. Tap **Paintings**, then **Add an entry**.
3. Fill in:
   - **Title**
   - **Photo of the painting**: shoot it straight on, in good daylight, and crop to the edge of the canvas.
   - **Year**, **Medium** (e.g. Acrylic on canvas)
   - **Width** and **Height** in inches. These power the size label and the "On a wall" view.
   - **Close-up photos** (optional): texture or detail shots. They show under the painting.
   - **Status**: Available, Sold or Not for sale. Sold paintings get a small red dot, like in a gallery.
   - **Show on home page**: turn on for your best pieces.
   - **Date added**: today. Newest paintings show first.
4. Tap **Save**. The site updates in about two minutes.

To mark something as sold later, open it, change **Status** to Sold, and save.

## Custom domain (later)

1. Buy the domain in Cloudflare: dashboard → **Domain Registration** → **Register Domains**. If he wants both spellings, buy both.
2. Workers & Pages → `ramos` → **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
3. Add the second spelling as a redirect to the main one: **Rules** → **Redirect Rules**.
4. Update `SITE_URL` in the Cloudflare build settings and the `Sitemap:` line in `public/robots.txt`.

## Features

- **On a wall**: every painting with a width and height gets an "On a wall" view that shows it at true scale above a 7′ sofa next to a 5′8″ person. It's a plain line drawing, generated from the numbers, not a stock or AI photo.
- **Close-ups**: optional detail photos per painting. Visitors tap any image to open it full size, then tap again to zoom into the paint.
- **Wall tint**: optional (Site settings). It tints the wall behind each painting slightly toward that painting's dominant color. It's worked out from the photo at build time. Off by default.
- **Signature**: shown under the name on the home page. Swap `src/assets/signature.svg` for the real one. Keep `stroke`/`fill` set to `currentColor`.

## Still to do

- [ ] Final name spelling, then update `src/data/site.json` and the favicon (`public/favicon.svg`)
- [ ] Real signature: photograph it on white paper and trace it to SVG, replacing `src/assets/signature.svg`
- [ ] Real email and footer links in `src/data/site.json`
- [ ] Replace the placeholder paintings and portrait with real ones (delete the `placeholder-*` images and their `.md` files)
- [ ] Bio in `src/content/about/about.md`
- [ ] Decide whether people should email to inquire (current) or use a contact form
