# Hsi-Ning Wang — Personal Website

A minimal personal website built with Next.js and prepared for Vercel.

The visual design is based on
[zirafa/simple-website-template](https://github.com/zirafa/simple-website-template).
Its background image, logo, typography, colors, and single-page navigation style
are intentionally preserved.

## Local development

```bash
npm install
npm run dev
```

## Deploy

Import this directory into Vercel. Vercel will detect Next.js and run
`npm run build` automatically.

## Post a photo set

1. Put the original images in `public/gallery/<set-name>/`.
2. Add `content/gallery/<set-name>.json`.
3. Commit and push. Vercel will publish the set automatically.

The JSON file uses this format:

```json
{
  "title": "Set title",
  "date": "2026-07-26",
  "description": "A short introduction to the photo set.",
  "published": true,
  "photos": [
    {
      "src": "/gallery/set-name/photo-01.jpg",
      "alt": "An accessible description of the photo",
      "caption": "An optional visible caption."
    }
  ]
}
```

The JSON filename becomes the URL. For example,
`content/gallery/summer-trip.json` is published at `/gallery/summer-trip`.
Set `published` to `false` to keep a group as a draft. The first photo is used
as the group cover.

## Post a project

Create `content/projects/<project-name>.md`. Projects use Markdown for their
details and appear as cover cards in the Projects tab.

```md
---
title: "Project title"
date: "2026-07-26"
summary: "A short project introduction."
cover: "/projects/project-name/cover.jpg"
coverAlt: "An accessible description of the cover"
tags:
  - Next.js
  - TypeScript
published: true
---

## Overview

Write the full project details here using Markdown.
```

The Markdown filename becomes the URL. For example,
`content/projects/personal-site.md` is published at
`/projects/personal-site`. Set `published` to `false` to keep a project as a
draft.

## Edit with Pages CMS

Once `.pages.yml` is on GitHub, sign in at [Pages CMS](https://app.pagescms.org/).
Grant its GitHub app access to `xiningwang19/my_personal_website` and open
the branch you normally publish from. Saving writes to GitHub, so the same
deployment rules apply as for a manual edit.

- **Home and About** edits the introduction, biography and contact links.
- **Writings** and **Projects** store the editor body as Markdown.
- **Gallery** uses the first photo as the cover. The site reads dimensions
  from the files automatically for gallery photos and project covers.
- Use lowercase ASCII letters, numbers and hyphens for entry filenames
  before the extension. Renaming an existing file changes its URL.
- New entries default to unpublished. Complete required fields even for
  drafts, since the build reads them too. Drafts and uploaded media are
  visible to anyone who can read the repository. Switch Published on and
  save to include the entry in the next build.

### Upload images

Use Upload in a photo or cover field, or insert an image in the rich-text
editor. The picker starts in `public/gallery`, `public/projects` or
`public/writings` according to the section. Pages CMS assigns a random
filename and stores the upload in GitHub. Save the entry to record its
public URL (for example, `/projects/example.webp`). To reuse a file,
select it from the media library instead of uploading it again.

Use web-ready JPEG, PNG, WebP, GIF or AVIF files. Uploads are public,
including files used in drafts. Remove private metadata before uploading.
Replacing a reference does not clean up old uploads. Check for other uses
before deleting a file in Media. Missing gallery photos or project covers
will fail the build and identify the affected entry.
