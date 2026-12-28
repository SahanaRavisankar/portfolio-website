# Portfolio

My personal portfolio site, designed as a small adventure game. Built with React and Vite.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
cp -n .env.example .env   # then add your Web3Forms key
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm test` | Tests (terminal commands, form sending, download files) |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## How it fits together

`index.html` loads `src/main.jsx`, which renders `src/App.jsx`:

```mermaid
graph TD
  App --> Header
  App --> Hero
  App --> About
  App --> Work
  App --> Skills
  App --> Contact
  App --> Trail
  App --> Footer
  Hero --> Scene
  Hero --> Terminal
  About --> Downloads
  Contact --> ContactForm
  ContactForm --> send[send.js]
```

`About`, `Work`, `Skills` and `Contact` are each wrapped in `Section`, which draws the level gate and decorations (`Decor`).

```
src/
  data/content.js       Text, links, skills, jobs and terminal replies
  styles/global.css     Colours, fonts and base styles
  components/           One folder per component, with its own CSS
    Header/             Navigation and current-section highlight
    Hero/               Sunset scene and title
    Terminal/           Command line; logic in commands.js
    Section/            Shared section layout and card styles
    About/ Work/ Skills/ Contact/ Footer/
    Downloads/          Resume and cover letter buttons
    Trail/              Dotted path linking the sections
  Resume_Coverletter/   Downloadable documents
public/logos/           Images served as they are
```

## Changing content

- **Text, skills, jobs, links:** edit `src/data/content.js`. Some headings live in the component files.
- **Resume and cover letter:** replace the files in `src/Resume_Coverletter/`, keeping the same names.
- **Terminal commands:** add the reply to `replies` in `content.js`. Quick-tap buttons are listed in `Terminal.jsx`.

## Contact form

Messages are sent by email through [Web3Forms](https://web3forms.com), with an hCaptcha check.

1. Put your access key in `.env` as `VITE_WEB3FORMS_KEY`.
2. In the Web3Forms dashboard, select hCaptcha as the spam protection.

Without a key, the form asks visitors to email instead. `.env` is ignored by Git, but the key is still visible in the built site, so the dashboard setting matters. The captcha may not work on `localhost`.

## Deploy on Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_WEB3FORMS_KEY` (not marked as secret, or the secret scan may fail the build)
