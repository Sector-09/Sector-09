# SECTOR 09 — Collective website

A responsive independent film collective website built with plain HTML, CSS and JavaScript. No build tools or paid dependencies are required.

## Preview
Open `index.html` in a browser. For best results, run a local server (for example, VS Code Live Server).

## Add imagery
Place your own images in `assets/`. These are the filenames referenced by the starter content:
- `hero.jpg` — full-screen homepage hero
- `manifesto.jpg` — production / behind-the-scenes image
- `film-01.jpg`, `film-02.jpg`, `film-03.jpg` — project images
- `member-001.jpg` — portrait for the starter member
- `dept-directing.jpg`, `dept-cinematography.jpg`, `dept-production-design.jpg`, `dept-sound.jpg`, `dept-editing.jpg`, `dept-photography.jpg` — department imagery

Images are optional; gradient placeholders remain if files are missing.

## Edit content in script.js
All content is data-driven. Edit the arrays at the top of `script.js`.

### Add a selected member
Copy an object in `members` and give it:
- a unique `id`
- `name`
- `roles` (array of creative roles)
- `bio`
- `portrait` filename
- `projects` (film IDs)
- `departments` (department IDs)
- optional `credits`

Only people included in `members` appear in the public roster. This supports the curated-membership model.

### Add a department
Add a new object to `departments` with a unique `id`, `name`, `summary`, `image`, and `members` array. The site creates the department card automatically. Add the department ID to relevant members' `departments` arrays.

### Add a Sector 09 production
Add a film object to `films` with a unique `id`, title, type, year, runtime, image filename, synopsis, and a `credits` array. Each credit has a role and a member ID. This links film credits directly to member profiles.

### Update the journal
Edit the `notes` array.

## Before publishing
- Replace `Your Name` and the sample biographies / project descriptions.
- Replace `hello@sector09.studio` in `index.html` with the real company email.
- Replace placeholder images with assets you own or have permission to use.
- Verify every production credit and member relationship.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and `assets/` to the repository root.
3. Open Settings → Pages.
4. Choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. GitHub will provide the public URL.

## Current version notes
This is a front-end starter site. Film, member, and department details open in interactive overlays. Content is edited in `script.js`; there is no admin dashboard or database yet. The starter member and films are sample content and should be replaced with accurate information before public launch.
