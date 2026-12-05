# HITK ACM Student Chapter Website

This repository contains the source code for the official website of the HITK ACM Student Chapter.

---

## About ACM

The **Association for Computing Machinery (ACM)** is the world's largest educational and scientific computing society, uniting computing educators, researchers, and professionals to inspire dialogue, share resources, and address the field's challenges. ACM provides more than 100,000 members with the tools and resources to advance skills and career opportunities. ACM serves its members and the computing profession with leading-edge publications, conferences, and career resources.

---

## About HITK ACM Student Chapter

The **Heritage Institute of Technology (HITK) ACM Student Chapter** is a vibrant and active student-run organization dedicated to fostering a strong computing community within the college. Aligned with ACM's mission, our chapter aims to promote computer science education, facilitate professional development, and encourage innovation among students. We regularly organize workshops, coding competitions, technical talks, and various events to enhance students' skills, connect them with industry professionals, and prepare them for successful careers in technology.

### Timezone Note

All registration/event deadlines must include timezone (`+05:30` for IST).

Example:
if deadline is 18th March 2026 23:59PM, then write like

```js
...
  registration_deadline:`2026-03-18T23:59:00+05:30`
...
```

Do NOT omit timezone (e.g. `2026-03-18T23:59:00`) as it leads to incorrect comparisons.

### Convert image format to Webp

- Install sharp-cli globally, sharp-cli is the CLI for sharp, a high performance Node.js image processing module.

```sh
pnpm add -g sharp-cli # or npm i -g sharp-cli
```

- Convert assets from png, jpg, jpeg to webp format with 70% quality

```sh
sharp --input "png,jpg,jpeg files" \
  --autoOrient \
  --format webp \
  --quality 70 \
  --output "output-path" # for current folder remove output flag
```

Example:

```sh
sharp --input "public/originals/event-banners/*.{png,jpeg,jpg}" \
  --autoOrient \
  --format webp \
  --quality 70 \
  --output public/webp/event-banners
```

- After this use the smaller sized webp images in appropriate places.

Notes

- Always use `--autoOrient` to correctly handle portrait images (EXIF orientation)
- Always use `--input` when converting multiple files
- Quote glob patterns to avoid shell (zsh) expansion issues

### Image folders

```sh
public/
  originals/        # full-size JPG/PNG sources, git-ignored (kept locally only)
  webp/             # optimised images used by the site
    event-banners/  # event posters (bannerImages)
    events/         # event and meet photos, grouped by year folder
    general/        # logo, about page and other pictures
    past-members/
    team/           # current members
```

`originals/` mirrors the folders inside `webp/`. Event photos in `data/events.ts`
and `data/albums.ts` use `photos.folder` relative to `public/webp/events/`.

Because `originals/` sits inside `public/`, a local `next build` copies it into the
output too. Move it aside first if you deploy a locally built folder.

### Batch convert originals to WebP

```sh
find public/originals -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) \
| while IFS= read -r img; do
    rel="${img#public/originals/}"
    out="public/webp/${rel%.*}.webp"
    mkdir -p "$(dirname "$out")"
    sharp --input "$img" --autoOrient --format webp --quality 70 --output "$out"
done
```

Optional resize (recommended for galleries): add `--resize 1600` before `--format webp`.

#### Rebuild after optimization

```sh
rm -rf out
NEXT_PUBLIC_STATIC_EXPORT=true pnpm build
```

##### Reasons for this

- Prevents bloated static builds
- Reduces deploy size and I/O
- Keeps original assets safe
- Ensures predictable cPanel deployments
