# Maintainer guide

This guide is for the chapter members who maintain this website from year to year. It is **not** an open-source contribution guide: changes come from the chapter's web team, and the live site is deployed by whoever holds the cPanel access.

Read the [README](README.md) first for the folder structure, content updates and image rules.

---

## Access and contact

You need access to three places. None of them can be self-served, so ask for them before you start:

- **GitHub:** maintainer access to `acmhitkorg/acmhitkweb`
- **cPanel:** the chapter's hosting account, for deploying
- **Vercel:** the chapter's project, for preview deployments

For access, or if anything in this guide is unclear, contact:

**Aryan Ghosh**, Chair (2026-27), Heritage Institute of Technology ACM Student Chapter
Email: aryan.ghosh.cse27@heritageit.edu.in
Phone: 98300706661

---

## How the pieces fit

| Place                                                    | What it is                                                                                                 |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `acmhitkorg/acmhitkweb` (the parent repo)                | The master copy. `main` is what is live; `feat--staging` is where changes are collected and checked first. |
| Your fork, `<your-username>/<fork-name>`                 | Your own copy on GitHub. You push your work here.                                                          |
| Your local folder                                        | A clone of your fork, with the parent repo added as `upstream`.                                            |
| cPanel repo, `/home/hitkhosting/repositories/acmhitkweb` | The server's clone of the parent repo, on `main`.                                                          |
| `public_html` on the server                              | The live website. Deploying copies `out/` into it.                                                         |

Changes travel in one direction:

```text
your branch → parent feat--staging → (release) static build on staging → parent main → cPanel → live site
```

---

## One-time setup

1. Fork `acmhitkorg/acmhitkweb` on GitHub. Untick "Copy the main branch only" so `feat--staging` comes too.
2. Clone your fork and add the parent repo as `upstream`:

    ```sh
    git clone https://github.com/<your-username>/<fork-name>.git
    cd <fork-name>
    git remote add upstream https://github.com/acmhitkorg/acmhitkweb.git
    git remote -v
    ```

3. Install and run:

    ```sh
    npm install
    npm run dev
    ```

4. Ask the outgoing maintainer for the `public/originals/` folder (the full-size photos). It is not on GitHub. Put it in `public/originals/` of your clone.

---

## Everyday workflow

### 1. Start from the latest staging

```sh
git checkout feat--staging
git pull upstream feat--staging
```

### 2. Make the change on a branch

```sh
git checkout -b add-november-events
```

Edit, then check your work:

```sh
npm run dev
npx tsc --noEmit
npm run lint
```

To test a production build while working on staging, a normal build is enough:

```sh
npm run build
```

Leave `NEXT_PUBLIC_STATIC_EXPORT` unset (or `false`) during normal work, and do not commit `out/`. The static export (`NEXT_PUBLIC_STATIC_EXPORT=true`) is only built when releasing to the parent `main`, as described in [Releasing to the live site](#releasing-to-the-live-site).

### 3. Push to your fork

```sh
git add -A
git commit -m "Add November events"
git push origin add-november-events
```

Before `git add -A`, run `git status` and make sure no `.jpg`, `.jpeg` or `.png` files and no `out/` changes are listed.

### 4. Open a pull request into staging

On GitHub, open a pull request from `<your-username>:add-november-events` into **`acmhitkorg:feat--staging`**. Not into `main`.

Another maintainer reviews it. Once it is merged, everyone's staging moves forward.

### 5. Keep your fork's staging in sync

```sh
git checkout feat--staging
git pull upstream feat--staging
git push origin feat--staging
```

---

## Releasing to the live site

Done by the maintainer who deploys, once the changes on the parent `feat--staging` have been checked. The static build is made on staging, then staging goes to `main` through a pull request.

### 1. Get the latest staging

```sh
git checkout feat--staging
git pull upstream feat--staging
```

### 2. Build the static export

bash:

```sh
rm -rf out
NEXT_PUBLIC_STATIC_EXPORT=true npm run build
```

PowerShell:

```powershell
Remove-Item -Recurse -Force out -ErrorAction SilentlyContinue
$env:NEXT_PUBLIC_STATIC_EXPORT="true"; npm run build
```

### 3. Delete `out/originals`. Every single time.

Next.js copies all of `public/` into `out/`, so your local full-size photos end up in `out/originals/`. Remove them before committing:

bash:

```sh
rm -rf out/originals
```

PowerShell:

```powershell
Remove-Item -Recurse -Force out\originals -ErrorAction SilentlyContinue
```

Then confirm. The first must be true and the second false:

```powershell
Test-Path out\index.html
Test-Path out\originals
```

### 4. Commit the build to your staging

```sh
git add out
git status
git commit -m "Build"
git push origin feat--staging
```

`git status` should list only files inside `out/`.

### 5. Sync it to the parent staging

On GitHub, open a pull request from `<your-username>:feat--staging` into **`acmhitkorg:feat--staging`** and merge it.

### 6. Open a pull request from staging to main

Open a pull request from `acmhitkorg:feat--staging` into **`acmhitkorg:main`** and merge it. `main` now has the new build.

### 7. Deploy on cPanel

1. cPanel → **Git Version Control** → **Manage** on `acmhitkweb`.
2. Check **Checked-Out Branch** is `main`.
3. **Pull or Deploy** tab → **Update from Remote**.
4. **Deploy HEAD Commit**.
5. Open the site in a private window, press Ctrl+F5 and check Home, Events, Gallery, Annual Meets, Team and Contact.

`.cpanel.yml` copies `out/` into `public_html` with `rsync --delete`, so anything in `public_html` that is not in `out/` is removed. Do not upload files to `public_html` by hand; they will disappear on the next deploy.

---

## Rules that keep the repository healthy

- **No JPG, JPEG or PNG in Git.** Convert to WebP first (see the README). The full-size files stay in `public/originals/`, which is git-ignored.
- **`out/` is committed only by the deploying maintainer**, only on release, and only after `out/originals` is deleted. Feature pull requests should not touch `out/`.
- **Never force-push** to `main` or `feat--staging` of the parent repo.
- **Deadlines always carry `+05:30`.**
- **Event text is factual.** Only add details that come from the official mail, poster or form. Leave a field out rather than guess.
- **No secrets in the repo.** Keep keys in `.env.local`, which is git-ignored.

---

## Background: why these rules exist

In December 2026 the repository had grown to about 1 GB, because full-size photos and every old build had been committed. The history was rewritten to remove `assets/`, old `out/` folders and every JPG and PNG, bringing it down to about 120 MB, and everyone re-forked.

If someone pushes from a copy made **before** that clean-up, the old history comes back. Anyone unsure whether their copy is old should delete it and clone their fork again.

---

## Handing over

When you pass the site on to the next team:

1. Give them maintainer access to `acmhitkorg/acmhitkweb`, and access to the Vercel project.
2. Hand over the `public/originals/` folder (for example as a zip on the chapter's Google Drive).
3. Hand over cPanel access through the chapter's official account.
4. Walk them through one release using this guide.
