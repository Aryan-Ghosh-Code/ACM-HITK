# Heritage Institute of Technology ACM Student Chapter Website

Source code for the official website of the Heritage Institute of Technology (HITK) ACM Student Chapter, Kolkata.

The site is a static Next.js app. It is built on a maintainer's machine, the build output (`out/`) is committed, and cPanel copies `out/` to the live server.

> Maintaining the site? Read [CONTRIBUTING.md](CONTRIBUTING.md) for the branch workflow, the deploy steps and the rules that keep the repository small.

---

## Tech stack

- **Next.js 15** (App Router), exported as a static site
- **React 18**, **TypeScript**
- **Tailwind CSS 3**, shadcn/ui components on Radix
- **framer-motion** for animation, **lucide-react** for icons, **next-themes** for light and dark mode
- **sharp-cli** for converting images to WebP

Node.js 20 or newer is recommended.

---

## Getting started

```sh
npm install
npm run dev
```

Open http://localhost:3000.

| Command            | What it does                                                   |
| ------------------ | -------------------------------------------------------------- |
| `npm run dev`      | Local development server                                       |
| `npm run build`    | Production build (add the static flag below to produce `out/`) |
| `npm run lint`     | ESLint                                                         |
| `npm run format`   | Prettier on the whole project                                  |
| `npx tsc --noEmit` | Type check                                                     |

---

## Folder structure

```text
app/                    Pages (one folder per route)
  page.tsx              Home
  about/  contact/  join/  team/  past-members/
  events/               Events list, filters and event popup
  photo-gallery/        Gallery, grouped by academic session
  annual-meets/         ACM Annual Regional Meets
  layout.tsx            Fonts, navigation, footer, theme
  globals.css           Theme colours and shared styles

components/
  site/                 Navigation links, footer, page sections, background effects
  Home/                 Home page sections
  Events/               Event card, event popup, event details
  Gallery/              Lightbox
  Meets/                Annual meet section
  motion/               Reusable animation helpers
  ui/                   shadcn/ui building blocks

data/                   All site content. Most updates only touch this folder.
  events.ts             upcomingEvents and pastEvents
  meets.ts              Annual Regional Meets (text and photos)
  albums.ts             Gallery albums that are not events (visits, archives)
  team.tsx              Current team
  pastMembers.tsx       Past members
  index.tsx             Re-exports, social links, misc content

lib/
  events.ts             Date parsing, academic sessions, card text, money formatting
  gallery.ts            Builds the gallery from events and albums
types/index.ts          Event, Speaker, Album and other types

public/
  webp/                 Optimised images used by the site (committed)
    event-banners/      Event posters (bannerImages)
    events/             Event and meet photos, one folder per academic year
    general/            Logo, about page and other pictures
    team/               Current members
    past-members/       Past members
  originals/            Full-size JPG and PNG sources (git-ignored, local only)
  attachments/          PDFs and templates linked from events
  acmhitk.ico

out/                    Static build that is deployed (committed by maintainers only)
.cpanel.yml             Deploy script used by cPanel
```

---

## Updating content

### Events (`data/events.ts`)

Add new events to `upcomingEvents`, or to the top of `pastEvents` once they are over. Every field except `title`, `type` and `date` is optional, and empty sections are hidden. The full list of fields is in `types/index.ts`.

```ts
{
  title: 'Talk title',
  type: 'Technical Session',
  organizer: 'Heritage Institute of Technology ACM Student Chapter',
  date: '2026-11-05',                 // machine-readable, drives sorting and sessions
  displayDate: '5th November 2026',
  time: '03:00 PM - 05:00 PM',
  location: 'ICT 312, Heritage Institute of Technology',
  summary: 'One or two lines. Shown on the card popup and the featured event.',
  speakers: [
    {
      name: 'Speaker Name',
      credentials: 'Role, Organisation · Degree, Institute',  // one line
      abstract: `First paragraph.

Second paragraph.`,                   // a blank line starts a new paragraph
    },
  ],
  collaborators: ['IQAC-HITK', 'IIC-HITK'],
  status: 'open',                     // 'open' shows the Register button
  registration_link: 'https://forms.gle/...',
  registration_deadline: '2026-11-04T10:00:00+05:30',
  attendees: 64,
  bannerImages: ['/webp/event-banners/Talk-Title.webp'],
  photos: {
    folder: 'ACM-Pics-2026_27/talk-title',   // inside public/webp/events/
    files: ['photo-1.webp', 'photo-2.webp'],
  },
}
```

Other optional fields: `tagline`, `schedule` (time, title, description), `format` (rounds, team size, judging), `subEvents`, `prize` (pool, breakdown, perks), `entryFee` (shown only when above 0), `highlights`, `notes`, `contacts`, `attachments`.

### Deadlines need a timezone

Always write registration deadlines with `+05:30` (IST):

```ts
registration_deadline: '2026-03-18T23:59:00+05:30';
```

Without it (for example `2026-03-18T23:59:00`) the deadline is compared in the visitor's timezone and registration can close at the wrong time.

### Gallery

The gallery builds itself from the `photos` of every event plus the albums in `data/albums.ts` and `data/meets.ts`. Albums are grouped by academic session, newest first. There is no separate gallery list to update.

---

## Images

### Rules

- The site only uses **`.webp`** images from `public/webp/`.
- Keep full-size JPG and PNG files in `public/originals/`, using the same sub-folders as `public/webp/`. This folder is git-ignored, so it never reaches GitHub.
- **Never commit `.jpg`, `.jpeg` or `.png` files.** The repository history was cleaned of them because they made cloning take very long.
- Use file names without spaces, for example `Speaker-Name-Event.webp`.

### Converting to WebP with sharp-cli

Install sharp-cli once:

```sh
npm i -g sharp-cli
```

Convert one folder (quality 70, correct orientation):

```sh
sharp --input "public/originals/event-banners/*.{png,jpeg,jpg}" \
  --autoOrient \
  --format webp \
  --quality 70 \
  --output public/webp/event-banners
```

Convert a single file in PowerShell:

```powershell
sharp --input "public/originals/event-banners/Poster.png" --autoOrient --format webp --quality 70 --output public/webp/event-banners
```

Notes:

- Always use `--autoOrient`, so portrait photos are not rotated.
- Always pass `--output`. Without it sharp-cli stops with an error.
- Quote glob patterns so the shell does not expand them.
- For gallery photos, add `--resize 1600` before `--format webp` to keep files small.

### Converting everything in `originals/` (bash)

```sh
find public/originals -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) \
| while IFS= read -r img; do
    rel="${img#public/originals/}"
    out="public/webp/${rel%.*}.webp"
    mkdir -p "$(dirname "$out")"
    sharp --input "$img" --autoOrient --format webp --quality 70 --output "$(dirname "$out")"
done
```

---

## Static build

The live site is the static export in `out/`.

**You only need the static export when releasing to `main` of the parent repo.** While developing, a normal build is enough:

```sh
npm run build
```

Leave `NEXT_PUBLIC_STATIC_EXPORT` unset (or `false`) and do not commit `out/`.

To produce the static export for a release:

bash:

```sh
rm -rf out
NEXT_PUBLIC_STATIC_EXPORT=true npm run build
rm -rf out/originals
```

PowerShell:

```powershell
Remove-Item -Recurse -Force out -ErrorAction SilentlyContinue
$env:NEXT_PUBLIC_STATIC_EXPORT="true"; npm run build
Remove-Item -Recurse -Force out\originals -ErrorAction SilentlyContinue
```

The last line matters. Next.js copies everything in `public/` into `out/`, including your local `public/originals/`. **`out/originals` must be deleted before `out/` is committed**, otherwise hundreds of megabytes of full-size photos go to GitHub and to the server.

Only maintainers build and commit `out/`, and only when deploying. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## About ACM

The **Association for Computing Machinery (ACM)** is the world's largest educational and scientific computing society, uniting computing educators, researchers and professionals to inspire dialogue, share resources and address the field's challenges.

## About the HITK ACM Student Chapter

The **Heritage Institute of Technology ACM Student Chapter** is a student-run chapter that builds a computing community on campus through talks, workshops, competitions and industry sessions.
