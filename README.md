# paaldybsjord.com

Personal portfolio site built with Next.js 14 (App Router), Tailwind CSS, and TypeScript. Deployed as a static export to Cloudflare Pages.

---

## Running locally

```bash
npm install
cp .env.local.example .env.local   # edit the password if you like
npm run dev
```

Open http://localhost:3000.

---

## Adding a project

Edit [`data/projects.ts`](data/projects.ts) and add an object to the array:

```ts
{
  title: 'My New Project',
  description: 'What it does and why it matters.',
  tags: ['Tool', 'Language'],
  image: '/images/my-project.png', // optional – drop the file in /public/images/
  link: 'https://github.com/you/repo',
}
```

---

## Adding a video

Edit [`data/videos.ts`](data/videos.ts) and add an object:

```ts
{
  id: '4',                         // unique string
  title: 'My Video Title',
  date: '2024-06-01',              // ISO date
  description: 'Short description.',
  youtubeId: 'YOUTUBE_VIDEO_ID',   // the ?v= part of the URL
}
```

Make sure the YouTube video is set to **unlisted** so it won't appear in search results but can be embedded.

---

## Adding a personal photo

Drop the image in `/public/images/personal/` and edit [`data/personal.ts`](data/personal.ts) and add an object:

```ts
{
  caption: 'Hiking in the Alps',
  image: '/images/personal/hiking.jpg', // omit to show a placeholder tile
}
```

---

## Changing the video password

Update `NEXT_PUBLIC_VIDEO_PASSWORD` in `.env.local` (local dev) and in the Cloudflare Pages environment variables (production).

---

## Deploying to Cloudflare Pages

### First deploy

1. Push this repo to GitHub.
2. Log in to the [Cloudflare dashboard](https://dash.cloudflare.com) → **Pages** → **Create a project** → **Connect to Git**.
3. Select your repo, then set:
   - **Framework preset:** Next.js (Static HTML Export)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Under **Environment variables**, add:
   - `NEXT_PUBLIC_VIDEO_PASSWORD` → your chosen password
5. Click **Save and Deploy**.

### Subsequent deploys

Push to `main` — Cloudflare Pages rebuilds automatically.

---

## Connecting a custom domain in Cloudflare DNS

1. In Cloudflare Pages → your project → **Custom domains** → **Set up a custom domain**.
2. Enter `paaldybsjord.com` (and optionally `www.paaldybsjord.com`).
3. Cloudflare will automatically add the required DNS records if your domain is managed by Cloudflare.
4. If using an external registrar, point your nameservers to Cloudflare first, then add the CNAME records Cloudflare shows you.

---

## TODO checklist before going live

- [ ] Replace `/public/images/headshot.jpg` with your actual headshot
- [ ] Replace `/public/images/about-photo.jpg` with your about page photo
- [ ] Replace `/public/cv.pdf` with your actual CV PDF
- [ ] Update bio paragraphs in `app/page.tsx` and `app/about/page.tsx`
- [ ] Fill in work experience in `app/cv/page.tsx`
- [ ] Add certifications in `app/cv/page.tsx`
- [ ] Replace placeholder YouTube IDs in `data/videos.ts`
- [ ] Add project screenshots to `/public/images/` and reference in `data/projects.ts`
- [ ] Set a strong `NEXT_PUBLIC_VIDEO_PASSWORD` in Cloudflare env vars

---

## Project structure

```
app/
  layout.tsx        # root layout with Navbar + Footer
  page.tsx          # Home (/)
  about/page.tsx    # About (/about)
  cv/page.tsx       # CV (/cv)
  projects/page.tsx # Projects (/projects)
  videos/
    page.tsx        # Videos shell (/videos)
    VideosClient.tsx # password gate + video grid (client component)
components/
  Navbar.tsx
  Footer.tsx
data/
  projects.ts       # edit to add/remove projects
  videos.ts         # edit to add/remove videos
public/
  cv.pdf            # TODO: replace with actual CV
  images/           # TODO: add headshot and project screenshots
```
