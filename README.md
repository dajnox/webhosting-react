# Web Hosting Template - React

A responsive landing page for a web hosting company. **React 17** + Create React App + **Bootstrap 4** — no backend, fully static.

[![React](https://img.shields.io/badge/React-17.0.2-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-4.1-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/docs/4.1/)
![Status](https://img.shields.io/badge/status-active-success)

![Home page](https://i.imgur.com/zMFO04f.png)

## What's included

- Header with navigation and hero banner
- Benefits block (icons + short texts)
- Domain search (.com, .net, .eu, .org…)
- Three pricing cards
- Promo / support section
- FAQ accordion
- Footer

All forms and buttons are placeholders — wire them up to your own system.

## Getting started

Requires [Node.js](https://nodejs.org/) (**Node 16 LTS** recommended; on 17+ add `NODE_OPTIONS=--openssl-legacy-provider`).

```sh
git clone https://github.com/dajnox/webhosting-react.git
cd webhosting-react

npm install
npm start        # http://localhost:3000
npm run build    # build/ → upload to your hosting
```

## Project structure

```text
src/
├── App.js          # section order
├── Header/         # nav + hero (+ Bootstrap.css)
├── Benefits/  Domain/  Services/  Promo/  Features/  Footer/
└── images/         # banners and icons
```

Each section is its own folder with an `index.js` and its CSS file.

## Before you publish

- `public/index.html` → page title, meta description, favicon
- `package.json` → `"name"`
- `src/Footer/index.js` → copyright
- replace lorem ipsum and empty links (`href=""`, `href="#"`)
- move the screenshot into `docs/` instead of imgur

## Deployment

- **Netlify / Vercel:** build `npm run build`, publish `build`
- **cPanel:** upload the contents of `build/` to `public_html`

Bootstrap JS (mobile menu, dropdown, FAQ) is loaded from a CDN in `public/index.html`.

## Credits

**Thanks for your purchase!** 🎉

- Code: **Hajrudin Softić** ([@dajnox](https://github.com/dajnox))
- Design: **Blažić (Roswell)**

If it helped — drop a ⭐
