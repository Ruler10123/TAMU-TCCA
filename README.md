# Tzu Chi Collegiate Association at Texas A&M

Website for the Texas A&M chapter of TCCA, the college branch of the Tzu Chi Foundation.

Built with Next.js (static export) and Tailwind CSS.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```

## Editing content

- Club details (email, meeting time, links): `src/lib/site.ts`
- Event photos and captions: `src/lib/photos.ts` (images live in `public/`, keep them under ~500 KB)
- Pages: `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`

## Contact form

The form posts directly from the browser to [FormSubmit](https://formsubmit.co), which emails each message to tamutcca@gmail.com. No server or API key is needed.

One-time setup: the first submission sends an activation email to tamutcca@gmail.com. Click **Activate Form** in that email; messages are delivered from then on. Afterwards you can swap the email in the endpoint for the random alias FormSubmit provides by setting `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` (e.g. `https://formsubmit.co/ajax/<alias>`).

## Deploy

- **GitHub Pages** (`https://ruler10123.github.io/TAMU-TCCA/`): `.github/workflows/deploy.yml` builds and deploys on every push to `main`. In repo Settings → Pages, set Source to **GitHub Actions**.
- **Vercel**: works with no extra config; the site is served from `/`.

Note: Texas A&M's campus DNS filter (Cisco Umbrella/OpenDNS) blocks every `*.vercel.app` address, so `tamu-tcca.vercel.app` shows a "connection is not private" warning on campus Wi-Fi. Share the GitHub Pages URL, or put a custom domain on the Vercel project.
