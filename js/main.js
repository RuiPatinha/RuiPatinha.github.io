/*
 * main.js — reads PROFILE (from data.js) and fills in the page.
 * Each page's <body data-page="..."> decides which parts run (see "Start").
 */

/* ── Small helpers ─────────────────────────────────────────── */

const $ = (sel) => document.querySelector(sel);

// Anything that comes from outside (like GitHub descriptions) goes through
// this before being put into HTML, so it can't inject markup.
function esc(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// Click tracking for the visitor statistics (Umami): data-umami-event attributes.
// Umami records a click on any element that has them; without Umami they do nothing.
function track(name, data = {}) {
  return ` data-umami-event="${esc(name)}"` + Object.entries(data)
    .map(([key, value]) => ` data-umami-event-${key}="${esc(value)}"`).join("");
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function timeAgo(dateString) {
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const seconds = (new Date(dateString) - Date.now()) / 1000;
  const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return "just now";
}

// GitHub's own colors for common languages
const LANG_COLORS = {
  Java: "#b07219", JavaScript: "#f1e05a", TypeScript: "#3178c6", HTML: "#e34c26",
  CSS: "#563d7c", Python: "#3572A5", Shell: "#89e051", SQL: "#e38c00", PLpgSQL: "#336790",
  Kotlin: "#A97BFF", Dockerfile: "#384d54", Vue: "#41b883",
};
const langColor = (lang) => LANG_COLORS[lang] || "#8e9aa8";

const ICONS = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2 .9v11.6h16V6.4l-8 5.6-8-5.6ZM5.6 6l6.4 4.5L18.4 6H5.6Z"/></svg>',
  download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3h3v8.5H17L12 17l-5-5.5h3.5V3ZM4 18.5h16V21H4v-2.5Z"/></svg>',
  file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l6 6v12.5A1.5 1.5 0 0 1 18.5 22h-13A1.5 1.5 0 0 1 4 20.5v-17A1.5 1.5 0 0 1 5.5 2H6Zm7 1.5V9h5.5L13 3.5ZM8 13h8v1.5H8V13Zm0 3.5h8V18H8v-1.5Z"/></svg>',
};

const P = PROFILE;
const ghUrl = P.github ? `https://github.com/${P.github}` : "";

// A few logos are black; flip them in dark mode so they stay visible.
const DARK_LOGOS = ["github", "mysql"];

const devicon = (icon) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`;

/* ── Menu button (phones) ──────────────────────────────────── */

function setupMenu() {
  const btn = $("#menu-toggle");
  const bar = $(".topbar");
  if (!btn) return;
  const setOpen = (open) => {
    bar.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => setOpen(!bar.classList.contains("open")));
  // Close after picking a link, or with the Escape key
  $(".topnav").addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

/* ── Page transitions ─────────────────────────────────────────
   Clicking a link to another page of this site: the page lifts
   away (CSS "leaving"), then the browser goes there, and the new
   page settles in. Links to other sites, new tabs, mailto: and
   jumps within the same page behave as normal.                   */

function setupPageTransitions() {
  if (reducedMotion) return;
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link || link.target === "_blank" || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = url.href; }, 160);
  });
  // Coming back with the Back button can restore the faded-out page: undo it
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));
}

/* ── Profile ───────────────────────────────────────────────── */

function renderProfile() {
  const initials = P.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  $("#avatar").innerHTML = P.photo
    ? `<img src="${esc(P.photo)}" alt="Photo of ${esc(P.name)}" />`
    : esc(initials);
  $("#brand").textContent = initials;
  $("#name").textContent = P.name;
  $("#role").textContent = P.role;
  $("#tagline").textContent = P.tagline;

  const links = [
    P.cv && `<a class="primary" href="${esc(P.cv)}" target="_blank" rel="noopener"${track("Download CV")}>${ICONS.file}Download CV</a>`,
    ghUrl && `<a href="${ghUrl}" target="_blank" rel="noopener"${track("GitHub", { where: "profile" })}>${ICONS.github}GitHub</a>`,
    P.linkedin && `<a href="${esc(P.linkedin)}" target="_blank" rel="noopener"${track("LinkedIn", { where: "profile" })}>${ICONS.linkedin}LinkedIn</a>`,
    P.email && `<a href="mailto:${esc(P.email)}"${track("Email", { where: "profile" })}>${ICONS.mail}Email</a>`,
  ].filter(Boolean);
  $("#links").innerHTML = links.map((l) => `<li>${l}</li>`).join("");

  // Contact card buttons
  $("#contact-actions").innerHTML = [
    P.email && `<a class="primary" href="mailto:${esc(P.email)}"${track("Email", { where: "contact" })}>Email me</a>`,
    P.linkedin && `<a href="${esc(P.linkedin)}" target="_blank" rel="noopener"${track("LinkedIn", { where: "contact" })}>LinkedIn</a>`,
    ghUrl && `<a href="${ghUrl}" target="_blank" rel="noopener"${track("GitHub", { where: "contact" })}>GitHub</a>`,
  ].filter(Boolean).join("");
}

/* ── The Java class card ──────────────────────────────────────
   Built as a list of [cssClass, text] pieces, then typed out.   */

function buildCode() {
  const className = P.name.replace(/[^A-Za-z0-9]/g, "") || "Me";
  const C = P.code;

  // A "private final String[] name = { ... };" field, from a list in data.js
  const arrayField = (name, items) => [
    ["kw", "    private final "], ["ty", "String[] "], ["", `${name} = {\n        `],
    ...items.flatMap((n, i) => [["st", `"${n}"`], ["", i < items.length - 1 ? ", " : "\n"]]),
    ["", "    };\n"],
  ];

  const parts = [
    ["kw", "public class "], ["ty", className], ["kw", " extends "], ["ty", "Developer"], ["", " {\n\n"],
    ["kw", "    private final "], ["ty", "String "], ["", "role = "], ["st", `"${P.role}"`], ["", ";\n"],
    ["kw", "    private final "], ["ty", "String "], ["", "location = "], ["st", `"${P.location}"`], ["", ";\n"],
    ["kw", "    private boolean "], ["", "openToWork = "], ["kw", String(Boolean(P.status))], ["", ";\n\n"],
    ...arrayField("languages", C.languages),
    ...arrayField("frameworks", C.frameworks),
    ...arrayField("tools", C.tools),
    ["", "\n"],
    ["co", `    // ${C.note}\n`],
    ["kw", "    public "], ["ty", "String "], ["", "learning() {\n"],
    ["kw", "        return "], ["st", `"${P.now.learning}"`], ["", ";\n"],
    ["", "    }\n}"],
  ];
  $("#code-file").textContent = `${className}.java`;
  return parts;
}

function renderCode(parts, upTo) {
  let left = upTo;
  let html = "";
  for (const [cls, text] of parts) {
    if (left <= 0) break;
    const piece = esc(text.slice(0, left));
    left -= text.length;
    html += cls ? `<span class="${cls}">${piece}</span>` : piece;
  }
  return html;
}

function typeCode() {
  const parts = buildCode();
  const total = parts.reduce((n, [, t]) => n + t.length, 0);
  const code = $("#code");
  // Screen readers get the full text right away; the typing is visual only.
  code.closest("pre").setAttribute("aria-label", parts.map((p) => p[1]).join(""));

  if (reducedMotion) {
    code.innerHTML = renderCode(parts, total);
    return;
  }
  let shown = 0;
  const step = () => {
    shown = Math.min(total, shown + 3);
    code.innerHTML = renderCode(parts, shown) + '<span class="caret"></span>';
    if (shown < total) setTimeout(step, 16);
  };
  setTimeout(step, 350);
}

/* ── About me ──────────────────────────────────────────────── */

function renderAbout() {
  $("#about-text").innerHTML = P.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#strengths").innerHTML = P.about.strengths.map((s) => `
    <li>
      <b>${esc(s.title)}</b>
      <span>${esc(s.text)}</span>
    </li>`).join("");
}

/* ── Right now ─────────────────────────────────────────────── */

function renderNow() {
  $("#status").textContent = P.status;
  $("#now").innerHTML = `
    <div><dt>Learning</dt><dd>${esc(P.now.learning)}</dd></div>
    <div><dt>Building</dt><dd>${esc(P.now.building)}</dd></div>
    <div><dt>Based in</dt><dd>${esc(P.location)}</dd></div>
    ${P.now.languages ? `<div><dt>Languages</dt><dd>${esc(P.now.languages)}</dd></div>` : ""}`;
}

/* ── Tech stack: every logo with its name ──────────────────── */

function renderStack() {
  $("#stack-groups").innerHTML = P.stack.map((g) => `
    <div class="stack-group">
      <h3>${esc(g.group)}</h3>
      <ul class="stack-items">
        ${g.items.map((i) => `
          <li class="tech">
            ${i.icon ? `<img src="${devicon(esc(i.icon))}" alt="" loading="lazy"
                 ${DARK_LOGOS.includes(i.icon) ? "data-dark-invert" : ""} onerror="this.remove()" />` : ""}
            <span>${esc(i.name)}</span>
          </li>`).join("")}
      </ul>
    </div>`).join("");
}

/* ── Projects ──────────────────────────────────────────────── */

// The two project lists, and which page each one lives on
const PAGES = {
  personal: { file: "personal.html", list: P.personalProjects },
  codeforall: { file: "code-for-all.html", list: P.codeForAllProjects },
};

function findProject(id) {
  for (const page of Object.values(PAGES)) {
    const project = page.list.find((p) => p.id === id);
    if (project) return { project, file: page.file };
  }
  return null;
}

const codeLink = (p) => (ghUrl && p.repo ? `${ghUrl}/${p.repo}` : "");

// Project tag → Devicon logo name. Tags not listed here show as plain text.
const TECH_ICONS = {
  "Java": "java", "JavaFX": "java",
  "Spring": "spring", "Spring Boot": "spring", "Spring MVC": "spring",
  "Spring Security": "spring", "Spring AI": "spring",
  "Hibernate/JPA": "hibernate", "PostgreSQL": "postgresql", "Maven": "maven",
  "JUnit": "junit", "JavaScript": "javascript", "HTML": "html5", "CSS": "css3",
  "Git": "git", "Postman": "postman", "Thymeleaf": "thymeleaf",
  "Spring Framework": "spring", "Hibernate": "hibernate", "Tomcat": "tomcat",
  "React": "react", "TypeScript": "typescript", "Docker": "docker",
};

// Tag chips with logos. With "max", extra tags collapse into "+N more".
function renderTags(tags, max = Infinity) {
  const shown = tags.slice(0, max);
  const hidden = tags.length - shown.length;
  return `<ul class="tags">${shown.map((t) => {
    const icon = TECH_ICONS[t];
    const img = icon
      ? `<img src="${devicon(icon)}" alt="" loading="lazy" ${DARK_LOGOS.includes(icon) ? "data-dark-invert" : ""} onerror="this.remove()" />`
      : "";
    return `<li>${img}${esc(t)}</li>`;
  }).join("")}${hidden > 0 ? `<li class="more-tags">+${hidden} more</li>` : ""}</ul>`;
}

/* ── Project previews ─────────────────────────────────────────
   Every project gets a picture, in this order:
     1. "image" in data.js
     2. the first picture in the repository's README on GitHub
     3. a drawn cover with the project's technologies
   The cover is always there, underneath: a picture that is missing
   or fails to load simply leaves it showing.                     */

function previewImg(src, alt = "") {
  return `<img class="preview-img" src="${esc(src)}" alt="${esc(alt)}" loading="lazy"
    onload="this.classList.add('loaded')" onerror="this.remove()" />`;
}

function renderPreview({ name, tags = [], image = "", imageAlt = "", repo = "" }) {
  const icons = [...new Set(tags.map((t) => TECH_ICONS[t]).filter(Boolean))].slice(0, 3);
  return `
    <div class="preview"${!image && repo ? ` data-readme="${esc(repo)}"` : ""}>
      <div class="preview-cover" aria-hidden="true">
        <div class="preview-icons">${icons.map((i) => `<img src="${devicon(i)}" alt="" loading="lazy" onerror="this.remove()" />`).join("")}</div>
        <span class="preview-name">~/${esc(name)}</span>
      </div>
      ${image ? previewImg(image, imageAlt) : ""}
    </div>`;
}

// The first real picture in a README: skips badges and other SVGs
function firstPicture(readme, base) {
  const pictures = /!\[[^\]]*\]\(\s*<?([^\s)>]+)|<img[^>]*?\ssrc=["']([^"']+)["']/gi;
  for (const [, markdown, html] of readme.matchAll(pictures)) {
    let url;
    try { url = new URL(markdown || html, base); } catch { continue; }
    if (url.protocol !== "https:" || /\.svg$|badge|shields\.io/i.test(url.hostname + url.pathname)) continue;
    // A link to the file's page on GitHub → the file itself
    if (url.hostname === "github.com") url.pathname = url.pathname.replace("/blob/", "/raw/");
    return url.href;
  }
  return "";
}

async function readmePicture(repo) {
  const key = `readme-picture:${repo}`;
  const cached = JSON.parse(sessionStorage.getItem(key) || "null");
  if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached.src;

  const base = `https://raw.githubusercontent.com/${encodeURIComponent(P.github)}/${encodeURIComponent(repo)}/HEAD/`;
  const res = await fetch(`${base}README.md`);
  const src = res.ok ? firstPicture(await res.text(), base) : "";
  sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), src }));
  return src;
}

function loadReadmePreviews(root) {
  root.querySelectorAll("[data-readme]").forEach(async (box) => {
    try {
      const src = await readmePicture(box.dataset.readme);
      if (src) box.insertAdjacentHTML("beforeend", previewImg(src));
    } catch {
      // GitHub unavailable: the drawn cover stays
    }
  });
}

// Home page: the latest project, big, then links to the two project pages
function renderLatest() {
  const found = findProject(P.latest.id);
  if (found) {
    const { project: p, file } = found;
    $("#latest").innerHTML = `
      <div class="latest-head">
        <p class="eyebrow">Latest project</p>
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
      </div>
      <h2 id="latest-h">${esc(p.title)}</h2>
      <p class="latest-summary">${esc(p.summary)}</p>
      ${p.why ? `<p class="latest-why">${esc(p.why)}</p>` : ""}
      ${renderTags(p.tags)}
      <div class="project-links">
        <a class="btn primary" href="${file}#${esc(p.id)}"${track("Read more", { project: p.id })}>Read more</a>
        ${codeLink(p) ? `<a class="btn" href="${esc(codeLink(p))}" target="_blank" rel="noopener"${track("See the code", { project: p.id })}>${ICONS.github}See the code</a>` : ""}
      </div>`;
  }

  $("#page-links").innerHTML = `
    <a class="card page-link" href="code-for-all.html"${track("Open page", { page: "Code for All_" })}>
      <span class="count">${P.codeForAllProjects.length} projects</span>
      <b>Code for All_ projects</b>
      <span>What I built at the bootcamp, from Java basics to a full-stack team app.</span>
    </a>
    <a class="card page-link" href="personal.html"${track("Open page", { page: "Personal projects" })}>
      <span class="count">${P.personalProjects.length} projects</span>
      <b>Personal projects</b>
      <span>What I build on my own time to learn something new.</span>
    </a>`;
}

// Project pages: summary, "why" and tags always show; the longer
// description and feature list sit behind "Show details".
function renderProjectPage(pageKey) {
  const { list } = PAGES[pageKey];
  $("#project-list").innerHTML = list.map((p) => `
    <article class="card project" id="${esc(p.id)}">
      ${renderPreview({ name: p.repo || p.id, tags: p.tags, image: p.image, imageAlt: p.imageAlt, repo: p.repo })}
      <div class="project-head">
        <h2>${esc(p.title)}</h2>
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
      </div>
      <p class="project-summary">${esc(p.summary)}</p>
      ${p.why ? `<div class="why"><h3>Why I built it</h3><p>${esc(p.why)}</p></div>` : ""}
      ${renderTags(p.tags)}
      <details class="details">
        <summary${track("Show details", { project: p.id })}>Show details</summary>
        <p>${esc(p.text)}</p>
        ${p.points.length ? `<ul class="points">${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
      </details>
      ${p.demo || p.download || codeLink(p) ? `
        <div class="project-links">
          ${p.demo ? `<a class="btn primary" href="${esc(p.demo)}" target="_blank" rel="noopener"${track("Live demo", { project: p.id })}>Live demo</a>` : ""}
          ${p.download ? `<a class="btn primary" href="${esc(p.download)}"${track("Download", { project: p.id })}>${ICONS.download}Download for Windows</a>` : ""}
          ${codeLink(p) ? `<a class="btn" href="${esc(codeLink(p))}" target="_blank" rel="noopener"${track("See the code", { project: p.id })}>${ICONS.github}See the code</a>` : ""}
        </div>` : ""}
    </article>`).join("");
  loadReadmePreviews($("#project-list"));

  // Keep the "Show details" label in step with the open/closed state
  document.querySelectorAll(".details").forEach((d) => d.addEventListener("toggle", () => {
    d.querySelector("summary").textContent = d.open ? "Hide details" : "Show details";
  }));
}

// Coming from "Read more" (#project-id): open that project and scroll to it
function openLinkedProject() {
  if (!location.hash) return;
  const card = document.getElementById(location.hash.slice(1));
  if (!card) return;
  const details = card.querySelector(".details");
  if (details) details.open = true;
  card.scrollIntoView();
}

/* ── More on GitHub (personal.html) ───────────────────────────
   Lists live repos that aren't already described on the site,
   so new repos show up automatically.                           */

async function getRepos(user) {
  // Cache for 10 minutes: GitHub allows 60 requests/hour without a login.
  const key = `gh-repos:${user}`;
  const cached = JSON.parse(sessionStorage.getItem(key) || "null");
  if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached.repos;

  const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`);
  if (!res.ok) throw new Error("unavailable");
  const repos = await res.json();
  sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), repos }));
  return repos;
}

async function loadMoreRepos() {
  const section = $("#more-repos");
  if (!section || !P.github) return;

  const described = [...P.personalProjects, ...P.codeForAllProjects]
    .map((p) => p.repo.toLowerCase()).filter(Boolean);
  // Not projects: this website's own repository and the GitHub profile README
  described.push(`${P.github}.github.io`.toLowerCase(), P.github.toLowerCase());

  try {
    const repos = (await getRepos(P.github))
      .filter((r) => !r.fork && !described.includes(r.name.toLowerCase()));
    if (!repos.length) return; // nothing new: keep the section hidden

    $("#repos").innerHTML = repos.map((r) => `
      <li>
        <a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener"${track("GitHub repo", { repo: r.name })}>
          ${renderPreview({ name: r.name, tags: [r.language], repo: r.name })}
          <h4>${esc(r.name.replace(/[-_]/g, " "))}</h4>
          <p>${r.description ? esc(r.description) : "No description yet."}</p>
          <div class="meta">
            ${r.language ? `<span><span class="swatch" style="background:${langColor(r.language)}"></span>${esc(r.language)}</span>` : ""}
            <span>Updated ${timeAgo(r.pushed_at)}</span>
          </div>
        </a>
      </li>`).join("");
    loadReadmePreviews(section);
    section.hidden = false;
  } catch {
    // GitHub unavailable: the section simply stays hidden
  }
}

/* ── Curriculum (code-for-all.html) ───────────────────────── */

function renderCurriculum() {
  const c = P.codeForAll;
  $("#experience").innerHTML = c.experience.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#curriculum").innerHTML = `
    <h2>${esc(c.heading)}</h2>
    <div class="areas">
      ${c.areas.map((a) => `
        <article class="area">
          <h3>${esc(a.title)}</h3>
          <p>${esc(a.text)}</p>
          ${renderTags(a.stack)}
        </article>`).join("")}
    </div>`;
}

/* ── What's next (future.html) ────────────────────────────── */

function renderFuturePage() {
  const f = P.future;
  $("#next-step").innerHTML = `
    <h2>${esc(f.nextStep.title)}</h2>
    ${f.nextStep.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}`;
  $("#building").innerHTML = `
    <h2>What I'll build next</h2>
    <ol class="build-list">
      ${f.building.map((b) => `
        <li>
          <div class="project-head">
            <h3>${esc(b.title)}</h3>
            ${b.status ? `<span class="badge">${esc(b.status)}</span>` : ""}
          </div>
          <p>${esc(b.text)}</p>
        </li>`).join("")}
    </ol>`;
  $("#learning").innerHTML = `
    <h2>What I want to learn</h2>
    ${renderTags(f.learning)}`;
}

/* ── Timeline ──────────────────────────────────────────────── */

function renderTimeline() {
  // Newest and most important first
  $("#tl").innerHTML = P.timeline.map((t) => `
    <li>
      <p class="when">${esc(t.when)}</p>
      <h3>${esc(t.title)}</h3>
      <p class="place">${esc(t.place)}</p>
      ${t.text ? `<p>${esc(t.text)}</p>` : ""}
    </li>`).join("");
}

/* ── Theme toggle ──────────────────────────────────────────── */

/* ── Replay intro button (top bar, every page) ─────────────── */

function setupReplay() {
  const btn = $("#replay-intro");
  if (!btn) return;
  btn.addEventListener("click", () => {
    sessionStorage.setItem("rp-intro-replay", "1");
    // The intro lives on the home page: go there (or reload it) and it plays
    if (reducedMotion) return location.assign("index.html");
    document.body.classList.add("leaving");
    setTimeout(() => location.assign("index.html"), 160);
  });
}

function setupTheme() {
  const btn = $("#theme-toggle");
  const sync = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  const root = document.documentElement;
  const apply = () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("rp-theme", next);
    sync();
  };
  btn.addEventListener("click", () => {
    if (!document.startViewTransition || reducedMotion) return apply();
    // The new theme spreads out in a circle from the button (see "Motion" in style.css)
    const r = btn.getBoundingClientRect();
    root.style.setProperty("--reveal-x", `${r.left + r.width / 2}px`);
    root.style.setProperty("--reveal-y", `${r.top + r.height / 2}px`);
    root.classList.add("theme-switching");
    document.startViewTransition(apply).finished.finally(() => root.classList.remove("theme-switching"));
  });
  sync();
}

/* ── Start ─────────────────────────────────────────────────── */

// <body data-page="..."> tells us which page we're on
const page = document.body.dataset.page;

$("#foot-name").textContent = P.name;
$("#year").textContent = new Date().getFullYear();
setupTheme();
setupMenu();
setupPageTransitions();
setupReplay();

if (page === "home") {
  renderProfile();
  window.introDone.then(typeCode); // the code card starts typing once the intro is gone
  renderAbout();
  renderNow();
  renderStack();
  renderLatest();
  renderTimeline();
} else if (page === "future") {
  renderFuturePage();
} else {
  if (page === "codeforall") renderCurriculum();
  renderProjectPage(page);
  openLinkedProject();
  if (page === "personal") loadMoreRepos();
}
