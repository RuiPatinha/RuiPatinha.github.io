/*
 * Boot intro (home page only).
 * Before the home page appears, the site's own source files type
 * themselves out in a terminal, then the screen lifts away.
 * Plays once per visit; skipped with reduced motion.
 * The <head> script in index.html decides whether it runs (html.intro-on).
 */
window.introDone = (function () {
  const root = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro || !root.classList.contains("intro-on")) {
    intro?.remove();
    return Promise.resolve();
  }

  const FILES = ["index.html", "css/style.css", "js/data.js", "js/main.js"];
  const DURATION = 6500;   // ms of typing
  const VISIBLE = 90;      // lines kept on screen (extra ones are cut off at the top)

  const screen = intro.querySelector(".intro-code");
  const fileLabel = intro.querySelector(".intro-file");
  const bar = intro.querySelector(".intro-bar span");
  const pct = intro.querySelector(".intro-pct");
  const skipBtn = intro.querySelector(".intro-skip");

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  let resolveDone;
  const done = new Promise((r) => (resolveDone = r));
  let finished = false;
  let lines = [];   // { kind: "cmd" | "code", text, n, file }
  let ends = [];    // cumulative character count at the end of each line
  let total = 0;
  let start = 0;

  function build(sources) {
    sources.forEach(([file, text]) => {
      lines.push({ kind: "cmd", text: `rui@portfolio:~$ cat ${file}`, file });
      text.replace(/\r/g, "").replace(/\t/g, "  ").split("\n")
        .forEach((t, i) => lines.push({ kind: "code", text: t, n: i + 1, file }));
    });
    lines.push({ kind: "ok", text: `Build complete: ${lines.filter((l) => l.kind === "code").length.toLocaleString("en")} lines written.`, file: "" });
    lines.forEach((l) => { total += l.text.length + 1; ends.push(total); });
  }

  // Index of the line that contains character number c
  function lineAt(c) {
    let lo = 0, hi = ends.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] < c) lo = mid + 1; else hi = mid;
    }
    return lo;
  }

  function render(chars) {
    const cur = lineAt(Math.max(1, chars));
    const from = Math.max(0, cur - VISIBLE + 1);
    let html = "";
    for (let i = from; i <= cur; i++) {
      const l = lines[i];
      const lineStart = i ? ends[i - 1] : 0;
      const text = i === cur ? l.text.slice(0, chars - lineStart) : l.text;
      const caret = i === cur ? '<i class="intro-caret"></i>' : "";
      if (l.kind === "code") {
        html += `<div><b>${l.n}</b>${esc(text)}${caret}</div>`;
      } else {
        html += `<div class="intro-${l.kind}">${esc(text)}${caret}</div>`;
      }
    }
    screen.innerHTML = html;
    fileLabel.textContent = lines[cur].file || "done";
    const p = Math.round((chars / total) * 100);
    bar.style.transform = `scaleX(${p / 100})`;
    pct.textContent = `${p}%`;
  }

  // Starts slow, so the first lines are visibly typed, then speeds up evenly
  const ease = (t) => t * t;

  function frame(now) {
    if (finished) return;
    const t = Math.min(1, (now - start) / DURATION);
    render(Math.floor(total * ease(t)));
    if (t < 1) requestAnimationFrame(frame);
    else setTimeout(() => finish("watched"), 900); // let "Build complete" sit for a moment
  }

  // how: "watched" when it plays to the end, "skipped" on a click or key, nothing if the files failed to load
  function finish(how) {
    if (finished) return;
    finished = true;
    if (how === "watched" || how instanceof Event) {
      window.umami?.track(how === "watched" ? "Intro watched" : "Intro skipped", { at: pct.textContent });
    }
    if (total) render(total);
    sessionStorage.setItem("rp-intro-seen", "1");
    removeEventListener("keydown", onKey);
    // The terminal fades out while the page fades in underneath it
    intro.classList.add("leaving");
    root.classList.add("intro-reveal");
    root.classList.remove("intro-on");
    setTimeout(resolveDone, 700);            // the code card starts once the page has settled
    setTimeout(() => {
      intro.remove();
      root.classList.remove("intro-reveal");
    }, 1400);
  }

  function onKey(e) {
    if (["Escape", "Enter", " "].includes(e.key)) { e.preventDefault(); finish(e); }
  }

  skipBtn.addEventListener("click", finish);
  intro.addEventListener("click", finish);
  addEventListener("keydown", onKey);

  // Read the real files. If they can't be read (e.g. opened from disk), skip the intro.
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("slow")), 2000));
  Promise.race([
    Promise.all(FILES.map((f) => fetch(f).then((r) => {
      if (!r.ok) throw new Error(f);
      return r.text().then((t) => [f, t]);
    }))),
    timeout,
  ]).then((sources) => {
    if (finished) return;
    build(sources);
    start = performance.now();
    requestAnimationFrame(frame);
  }).catch(finish);

  return done;
})();
