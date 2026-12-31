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

`/case-studies/last-frame-standing` is the Last Frame Standing case study. It can't sit under `/last-frame-standing`, because every address there goes to the game. Each section is its own component in `app/components/case/`, and the page's styles are in `app/assets/css/case-study.css`. The roadmap in `Deploy.vue` is copied from Jira by hand, so update it when a release ships. The home page links to it from "Now building". The page has its own light blue reading look, different from both the portfolio and the game. On that page only, the header says where you are and the footer is hidden.

The screen pictures in `public/case-studies/last-frame-standing/` are exported from the Figma file and show made-up films. Don't use screenshots with real posters: TMDB's terms allow its images to be kept for 6 months at most.
