# tylerparkerdev.com

Resume and contact site for Tyler Parker. Nuxt 4 (Vue) and plain CSS, generated as a static page. Two small scripts: `public/jelly.js` draws the squishy jelly laptop in the hero (a 2D canvas soft body with an incoming call on its screen), and `public/theme.js` handles the light and dark toggle. The story cards open with the browser's built-in popover, no script needed.

- `npm install`
- `npm run dev` to work locally
- `npm run generate` to build the static site into `.output/public`
- `npm run resume-pdf` to rebuild `public/Tyler_Parker_Resume.pdf` (needs Python with `reportlab`)

All resume text lives in `app/data/resume.json`. The page and the PDF both read from it, so edit it in one place.
The project case studies are left out of this version and can come back later.
