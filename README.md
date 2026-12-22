# Robotics portfolio

A static site built with [Astro](https://astro.build).

## Preview it on your computer

Install [Node.js](https://nodejs.org) 22.23.4 or newer, then run this once in this folder:

```bash
npm install
```

Start the preview, then open the address it prints:

```bash
npm run dev
```

## Fill it in

| To change | Edit |
|---|---|
| Name, intro, about, school, skills, links | `src/site.ts` |
| A project | `src/content/projects/<project>/index.md` |
| A project's main photo | `cover.jpg` in the same folder (about 1600 x 1000) |
| Your photo | Add `src/assets/profile.jpg` (square works best) |
| School photos | Add `src/assets/school.jpg` (UTD) and `src/assets/collin.jpg`, shown as circles |
| Browser tab icon | `public/favicon.png` (or `.svg`, `.ico`; keep only one) |
| Your resume | Replace the PDF in `public/`, keeping its name, or set `resume` in `src/site.ts` |
| Schools and honors | `schools` in `src/site.ts` |
| Colours | The variables at the top of `src/styles/global.css` |

### Add a project

1. Copy `src/content/projects/_template` and rename the copy. The folder name becomes the page address.
2. Add a photo called `cover.jpg`.
3. Edit `index.md`, and change `draft` to `false` when it is ready.

To remove a project, delete its folder.

### Media

- **YouTube:** set `youtube` to the video ID.
- **Short clip:** put an MP4 in `public/clips/` and set `clip`.
- **3D model:** put a GLB in `public/models/` and set `model`. Convert STL or STEP to GLB first; Blender can import STL and export GLB.

## Publish on GitHub Pages

1. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions** (needed once).
2. Push to the `Main` branch.

Every push to `Main` republishes the site. Progress shows in the **Actions** tab.
