# Rui Patinha · Portfolio

My personal portfolio website. It covers who I am, what I've built and where I'm heading as a junior software developer.

**Live site:** https://ruipatinha.github.io

Built from scratch with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no dependencies.

---

## About me

I'm a junior software developer and a graduate of the **Code for All_ Software Engineering & AI Bootcamp** in Porto (June to December 2026). I build full-stack web apps with Java, Spring, PostgreSQL and REST APIs, and I test them with JUnit and Mockito.

Before code, I studied Biology and Geology at the Universidade de Aveiro and taught science. That background shapes how I work: with method, curiosity and clear communication.

- **LinkedIn:** [rui-patinha](https://www.linkedin.com/in/rui-patinha-8193152b0)
- **GitHub:** [RuiPatinha](https://github.com/RuiPatinha)

---

## Pages

| Page | What's on it |
|---|---|
| **Home** (`index.html`) | Profile, a Java class that describes me, about me, education and experience, tech stack, my latest project and contact |
| **Personal projects** (`personal.html`) | The projects I build on my own time, plus any other public GitHub repositories |
| **Code for All_** (`code-for-all.html`) | My bootcamp experience, what the course covered and the projects I built there |
| **What's next** (`future.html`) | The role I'm looking for, what I'll build next and what I'm learning |

---

## Features

- **Terminal intro.** On the first visit, a full-screen terminal types out the site's own source code before the home page fades in. It plays once per visit and can be skipped (Esc or the "Skip intro" button). The **Replay intro** button in the top bar plays it again from any page.
- **Projects from GitHub.** The Personal projects page reads my public repositories from the GitHub API. Any new repository I create shows up there on its own, with no code changes.
- **Project previews.** Every project has a picture: one set in `data.js`, or the first picture in the repository's README, or a drawn cover with its technologies. New repositories get theirs automatically.
- **Black and metallic red design.** Dark by default, with a light "brushed steel" theme. The theme switch spreads out in a circle from the button.
- **Smooth page transitions** between pages, and click feedback on buttons and cards.
- **Typed code card.** The Java class on the home page types itself out.
- **Works on phones.** Responsive layout with a fold-out menu.
- **Accessible.** Keyboard navigation, visible focus, a skip link, screen-reader labels, good color contrast, and the "reduce motion" setting is respected.
- **Visitor statistics.** [Umami](https://umami.is) counts visits and the clicks that matter (CV downloads, project code links, contact links, intro skipped or watched). It uses no cookies, so the site needs no cookie banner, and it only counts visits to the live site, not local testing.

---

## Tech

| | |
|---|---|
| Languages | HTML, CSS, JavaScript (ES2020+) |
| Fonts | [Archivo](https://fonts.google.com/specimen/Archivo), [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), via Google Fonts |
| Logos | [Devicon](https://devicon.dev/) |
| Data | GitHub REST API (public repositories) |
| Hosting | GitHub Pages |

---

## Project structure

```
.
├── index.html            Home page
├── personal.html         Personal projects
├── code-for-all.html     Code for All_ projects
├── future.html           What's next
├── css/
│   └── style.css         All styles: design tokens, layout, themes, motion
├── js/
│   ├── data.js           All the site's content (text, links, projects, timeline)
│   ├── main.js           Builds each page from data.js
│   └── intro.js          The terminal intro on the home page
├── img/
│   └── rui.webp          Profile photo
├── Rui_Patinha_CV.pdf    My CV (the "Download CV" button)
└── serve.js              Small local server for previewing
```

---

## Run it locally

You need [Node.js](https://nodejs.org/) to run the small preview server:

```bash
node serve.js
```

Then open http://localhost:5500.

> Opening `index.html` directly from disk also works. The terminal intro is skipped in that case, because the browser won't let a page read local files.

---

## Updating the content

Everything the site says lives in **`js/data.js`**, so there's no need to touch the HTML:

| Section | What it controls |
|---|---|
| `name`, `role`, `tagline`, `photo`, `status` | The profile card |
| `github`, `linkedin`, `email`, `cv` | Links and buttons |
| `code` | The Java class card on the home page |
| `about`, `now` | "About me" and "Right now" |
| `timeline` | Education & experience, newest first |
| `stack` | Tech stack |
| `latest` | Which project is shown as "Latest project" (by its `id`) |
| `personalProjects` | Projects on the Personal projects page |
| `codeForAll`, `codeForAllProjects` | The Code for All_ page |
| `future` | The What's next page |

An empty value (`""`) hides that item. To add a project to a page, add an entry to its list. Its `repo` field links the "See the code" button to GitHub.

---

## Deployment

The site is served by **GitHub Pages** from the `main` branch of the `RuiPatinha.github.io` repository. Every push to `main` updates the live site within a minute or two.

---

## Contact

Looking for a developer who's eager to learn and ship? Reach me on [LinkedIn](https://www.linkedin.com/in/rui-patinha-8193152b0) or through the contact section on the site.

© 2026 Rui Patinha
