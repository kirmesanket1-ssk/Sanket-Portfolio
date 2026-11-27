# Sanket_Portfoleio

A responsive developer portfolio built with React.js and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

The production files are created in the `dist/` folder.

## Project structure

Every section is its own component folder with its own `.jsx` and `.css`:

```
src/
  main.jsx, App.jsx
  styles/base.css           theme variables, reset, shared buttons/cards/chips/grids
  components/
    Navbar/      Navbar.jsx      Navbar.css
    Hero/        Hero.jsx        Hero.css
    Marquee/     Marquee.jsx     Marquee.css
    Section/     Section.jsx     Section.css   (shared section wrapper)
    About/       About.jsx       About.css
    Skills/      Skills.jsx      Skills.css
    Experience/  Experience.jsx  Experience.css
    Projects/    Projects.jsx    Projects.css
    Education/   Education.jsx   Education.css
    Contact/     Contact.jsx     Contact.css
    Footer/      Footer.jsx      Footer.css
    ProgressBar/ ProgressBar.jsx ProgressBar.css
    Icon/        Icon.jsx
  hooks/         useTheme, useReveal, useActiveSection, useProgress, useTyping
  data/          data.js (content), nav.js, marquee.js
```

## Edit your content

All text lives in `src/data/data.js` (profile, skills, experience, projects, education, certifications). Change it there and the site updates.

- Your resume is at `public/Sanket_Kirme_Resume.pdf`. Replace it with a newer file using the same name.
- Colours and theme variables are at the top of `src/styles/base.css`; each section's layout is in its own component CSS file.

## Deploy (free)

- **Vercel / Netlify**: import the project, build command `npm run build`, output folder `dist`.
- **GitHub Pages**: build, then publish the `dist` folder.
