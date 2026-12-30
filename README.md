# tylerparkerdev.com

Resume and contact site for Tyler Parker. Nuxt 4 (Vue) and plain CSS, generated as a static page. The only JavaScript is `public/deck.js`, the small script behind the "Problems I've solved" card deck.

- `npm install`
- `npm run dev` to work locally
- `npm run generate` to build the static site into `.output/public`
- `npm run resume-pdf` to rebuild `public/Tyler_Parker_Resume.pdf` (needs Python with `reportlab`)

All resume text lives in `app/data/resume.json`. The page and the PDF both read from it, so edit it in one place.

## Last Frame Standing

`/last-frame-standing` is the game, which has [its own repository](https://github.com/typarkerdev-dotcom/last-frame-standing) and Vercel project. The rewrite in `vercel.json` passes every address under that path to it, with or without a slash at the end, so the address bar stays on this site. It only works on Vercel, not with `npm run dev`.

## Case studies

The project case studies are left out of this version and can come back later.
