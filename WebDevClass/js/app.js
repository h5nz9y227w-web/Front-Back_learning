/* =========================================================
   WebDev Class — app.js
   Everything the site does: loading lessons, routing, sidebar,
   language/theme switching, search, progress, quizzes, tests.
   No frameworks, no build step: open index.html and it runs.
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. Small helpers
     --------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // localStorage can be blocked (private mode, some embeds) — never let it crash the site.
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  };

  // Escape text before putting it into HTML (so "<p>" in a lesson shows as text, not a tag).
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------------------------------------------------------
     2. App state (saved between visits)
     --------------------------------------------------------- */
  const state = {
    lang: store.get("wd.lang", "ka"),          // "ka" | "en"
    theme: document.documentElement.getAttribute("data-theme") || "light",
    track: store.get("wd.track", "front"),     // "front" | "back"
    progress: store.get("wd.progress", {}),    // { "front/html/links": true, ... }
    tests: store.get("wd.tests", {}),          // { "front/html": 87, ... } best % per subject
    openSubjects: {}                           // which sidebar groups are expanded
  };

  // Interface text in the current language
  const t = (key) => (UI[state.lang] && UI[state.lang][key]) || UI.en[key] || key;

  // Pick the right language from a bilingual value: {en: "...", ka: "..."} or a plain string
  const L = (v) => {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    return v[state.lang] != null ? v[state.lang] : (v.en != null ? v.en : v.ka);
  };

  /* Lesson text supports a tiny bit of formatting:
       `code`  **bold**  [link text](https://...)
     and lines starting with "- " become a bullet list. */
  function inline(text) {
    // split on `code` first, so * and [] inside code are never treated as formatting
    return String(text).split(/(`[^`]+`)/g).map((part) => {
      if (/^`[^`]+`$/.test(part)) return "<code>" + esc(part.slice(1, -1)) + "</code>";
      let s = esc(part);
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/(^|[\s(„"])\*([^*\s][^*]*?)\*(?=[\s.,;:!?)“"\-]|$)/g, "$1<em>$2</em>");
      s = s.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      return s;
    }).join("");
  }
  function block(text) {
    const lines = String(text).split("\n");
    if (lines.some((l) => l.startsWith("- "))) {
      const intro = lines.filter((l) => !l.startsWith("- ")).join(" ").trim();
      const items = lines.filter((l) => l.startsWith("- ")).map((l) => "<li>" + inline(l.slice(2)) + "</li>").join("");
      return (intro ? "<p>" + inline(intro) + "</p>" : "") + '<ul class="plain">' + items + "</ul>";
    }
    return "<p>" + inline(text) + "</p>";
  }

  /* ---------------------------------------------------------
     3. Loading the lesson files listed in data/course.js
        (plain <script> tags work even when opened from disk)
     --------------------------------------------------------- */
  function loadScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => { console.warn("Could not load", src); resolve(); };
      document.body.appendChild(s);
    });
  }
  async function loadCourse() {
    for (const file of window.COURSE_FILES) await loadScript(file); // keep the order
  }

  /* ---------------------------------------------------------
     4. Course index — quick lookups
     --------------------------------------------------------- */
  const keyOf = (s, l) => s.track + "/" + s.id + "/" + l.id;
  const isWritten = (lesson) => !!(lesson.theory && L(lesson.theory).length);
  const subjectsOf = (track) => Course.subjects.filter((s) => s.track === track);
  const findSubject = (track, id) => Course.subjects.find((s) => s.track === track && s.id === id);

  function subjectStats(s) {
    const total = s.lessons.length;
    const done = s.lessons.filter((l) => state.progress[keyOf(s, l)]).length;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  /* ---------------------------------------------------------
     5. Router — the address bar decides what we show
        #/front                      → track home
        #/front/html                 → subject overview
        #/front/html/links           → a lesson
        #/front/html/test            → final test
     --------------------------------------------------------- */
  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    return { track: parts[0], subject: parts[1], lesson: parts[2] };
  }

  function render() {
    const r = parseRoute();
    if (r.track !== "front" && r.track !== "back") {
      location.replace("#/" + state.track);
      return;
    }
    if (state.track !== r.track) { state.track = r.track; store.set("wd.track", r.track); }

    const subject = r.subject ? findSubject(r.track, r.subject) : null;
    if (subject) state.openSubjects[r.track + "/" + subject.id] = true;

    renderChrome();
    renderSidebar(r);

    const main = $("#content");
    if (!subject) renderTrackHome(main, r.track);
    else if (!r.lesson) renderSubject(main, subject);
    else if (r.lesson === "test") renderTest(main, subject);
    else {
      const idx = subject.lessons.findIndex((l) => l.id === r.lesson);
      if (idx < 0) renderSubject(main, subject);
      else renderLesson(main, subject, idx);
    }

    document.body.classList.remove("nav-open");
    window.scrollTo(0, 0);
    // keep the active link visible in a long sidebar
    const active = $(".side-link.active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  /* ---------------------------------------------------------
     6. Top bar: language, theme, track toggle, static labels
     --------------------------------------------------------- */
  function renderChrome() {
    document.documentElement.setAttribute("lang", state.lang);
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.getAttribute("data-i18n"))));
    $("#searchInput").placeholder = t("search");
    $("#langBtn").textContent = state.lang === "ka" ? "EN" : "ქარ";
    $("#langBtn").title = state.lang === "ka" ? "Switch to English" : "ქართულზე გადართვა";
    $$("#trackToggle button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.track === state.track)));
  }

  function setupTopbar() {
    $("#langBtn").addEventListener("click", () => {
      state.lang = state.lang === "ka" ? "en" : "ka";
      store.set("wd.lang", state.lang);
      buildSearchIndex();
      render();
    });

    $("#themeBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", state.theme);
      try { localStorage.setItem("wd.theme", state.theme); } catch (e) {}
    });

    $("#trackToggle").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-track]");
      if (b) location.hash = "#/" + b.dataset.track;
    });

    $("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
    $("#scrim").addEventListener("click", () => document.body.classList.remove("nav-open"));
  }

  /* ---------------------------------------------------------
     7. Sidebar: subjects → topics, checkmarks, progress bars
     --------------------------------------------------------- */
  function renderSidebar(r) {
    const subs = subjectsOf(r.track);
    let total = 0, done = 0;
    subs.forEach((s) => { const st = subjectStats(s); total += st.total; done += st.done; });
    const pct = total ? Math.round((done / total) * 100) : 0;

    let html = `
      <div class="side-overall">
        <div class="label"><span>${t("overall")}</span><span>${done}/${total}</span></div>
        <div class="bar"><span style="width:${pct}%"></span></div>
      </div>`;

    subs.forEach((s) => {
      const st = subjectStats(s);
      const open = state.openSubjects[s.track + "/" + s.id];
      html += `
        <div class="subject ${open ? "open" : ""}" data-subject="${esc(s.track + "/" + s.id)}">
          <button class="subject-head" type="button">
            <svg class="chev" viewBox="0 0 24 24" width="14" height="14"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <span>${esc(L(s.title))}</span>
            <span class="count">${st.done}/${st.total}</span>
          </button>
          <div class="subject-body">
            ${s.lessons.map((l) => {
              const k = keyOf(s, l);
              const active = r.subject === s.id && r.lesson === l.id;
              return `<a class="side-link ${state.progress[k] ? "done" : ""} ${active ? "active" : ""}" href="#/${s.track}/${s.id}/${l.id}">
                        <span class="check"></span><span>${esc(L(l.title))}</span>
                        ${isWritten(l) ? "" : `<span class="soon">${t("soon")}</span>`}
                      </a>`;
            }).join("")}
            <a class="side-link test ${state.tests[s.track + "/" + s.id] >= 0 ? "done" : ""} ${r.subject === s.id && r.lesson === "test" ? "active" : ""}" href="#/${s.track}/${s.id}/test">
              <span class="check"></span><span>${t("finalTest")}${state.tests[s.track + "/" + s.id] >= 0 ? " · " + state.tests[s.track + "/" + s.id] + "%" : ""}</span>
            </a>
          </div>
        </div>`;
    });

    const side = $("#sidebar");
    side.innerHTML = html;
    $$(".subject-head", side).forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = btn.parentElement;
        box.classList.toggle("open");
        state.openSubjects[box.dataset.subject] = box.classList.contains("open");
      });
    });
  }

  /* ---------------------------------------------------------
     8. Pages
     --------------------------------------------------------- */

  // 8a. Track home (Front-end or Back-end)
  function renderTrackHome(main, track) {
    const subs = subjectsOf(track);
    main.innerHTML = `
      <div class="page">
        <div class="eyebrow">${t(track)}</div>
        <h1>${esc(t(track === "front" ? "trackFrontTitle" : "trackBackTitle"))}</h1>
        <p class="lead">${esc(t(track === "front" ? "trackFrontLead" : "trackBackLead"))}</p>
        <div class="cards">
          ${subs.map((s) => {
            const st = subjectStats(s);
            return `<a class="card" href="#/${s.track}/${s.id}">
              <h3>${esc(L(s.title))}</h3>
              <p>${inline(L(s.tagline || s.intro))}</p>
              <div class="meta"><span>${st.total} ${t("lessons")}</span><span>${st.pct}%</span></div>
              <div class="bar"><span style="width:${st.pct}%"></span></div>
            </a>`;
          }).join("")}
        </div>
        <div class="howto">
          <h3>${t("howTitle")}</h3>
          <ol>${UI[state.lang].how.map((x) => "<li>" + esc(x) + "</li>").join("")}</ol>
        </div>
      </div>`;
    document.title = t(track) + " · " + t("brand");
    main.focus({ preventScroll: true });
  }

  // 8b. Subject overview: list of topics + final test
  function renderSubject(main, s) {
    const st = subjectStats(s);
    const best = state.tests[s.track + "/" + s.id];
    const firstOpen = s.lessons.find((l) => !state.progress[keyOf(s, l)]) || s.lessons[0];
    main.innerHTML = `
      <div class="page">
        <div class="crumbs"><a href="#/${s.track}">${t(s.track)}</a><span>›</span><span>${esc(L(s.title))}</span></div>
        <h1>${esc(L(s.title))}</h1>
        <p class="lead">${inline(L(s.intro))}</p>
        <div class="meta muted" style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
          <span>${st.done}/${st.total} ${t("lessonsDone")}</span><span>${st.pct}%</span>
        </div>
        <div class="bar" style="margin-bottom:24px"><span style="width:${st.pct}%"></span></div>
        <p><a class="primary-btn" style="display:inline-block;text-decoration:none" href="#/${s.track}/${s.id}/${firstOpen.id}">${st.done ? t("continue") : t("start")} →</a></p>
        <ul class="lesson-list" style="margin-top:28px">
          ${s.lessons.map((l, i) => `
            <li><a href="#/${s.track}/${s.id}/${l.id}">
              <span class="num">${String(i + 1).padStart(2, "0")}</span>
              <span>${esc(L(l.title))}</span>
              <span class="done-mark">${state.progress[keyOf(s, l)] ? "✓" : (isWritten(l) ? "" : `<span class="muted" style="font-size:12px">${t("soon")}</span>`)}</span>
            </a></li>`).join("")}
          <li><a href="#/${s.track}/${s.id}/test">
            <span class="num">★</span><span><strong>${t("finalTest")}</strong></span>
            <span class="done-mark">${best >= 0 ? best + "%" : ""}</span>
          </a></li>
        </ul>
      </div>`;
    document.title = L(s.title) + " · " + t("brand");
    main.focus({ preventScroll: true });
  }

  // 8c. A lesson, always in the same 5-part template
  function renderLesson(main, s, idx) {
    const lesson = s.lessons[idx];
    const key = keyOf(s, lesson);
    const prev = s.lessons[idx - 1];
    const next = s.lessons[idx + 1];
    const crumbs = `<div class="crumbs"><a href="#/${s.track}">${t(s.track)}</a><span>›</span><a href="#/${s.track}/${s.id}">${esc(L(s.title))}</a><span>›</span><span>${idx + 1}/${s.lessons.length}</span></div>`;

    document.title = L(lesson.title) + " · " + L(s.title);

    if (!isWritten(lesson)) {
      main.innerHTML = `<div class="page lesson">${crumbs}<h1>${esc(L(lesson.title))}</h1><p class="lead">${t("notWritten")}</p>${pager()}</div>`;
      return;
    }

    let n = 0;
    const H = (label, id) => `<h2 id="${id}"><span class="n">${++n}</span>${label}</h2>`;
    const levels = ["easy", "medium", "hard"];

    main.innerHTML = `
      <article class="page lesson">
        ${crumbs}
        <h1>${esc(L(lesson.title))}</h1>
        ${lesson.from ? `<span class="from-class">✎ ${t("fromClass")}: ${esc(L(lesson.from))}</span>` : ""}

        ${H(t("sTheory"), "theory")}
        ${L(lesson.theory).map(block).join("")}

        ${H(t("sCode"), "code")}
        ${codeBlock(lesson.code.src, lesson.code.lang, true)}
        ${lesson.explain && lesson.explain.length ? `
          <h3 style="font-size:16px;margin:24px 0 6px">${t("sExplain")}</h3>
          <ul class="explain">
            ${lesson.explain.map((e) => `<li><span class="ln">${String(e.l).includes("-") || String(e.l).includes(",") ? t("lines") : t("line")} ${esc(e.l)}</span><span>${inline(L(e))}</span></li>`).join("")}
          </ul>` : ""}

        ${H(t("sPractice"), "practice")}
        ${(lesson.practice || []).map((p, i) => `
          <div class="task">
            <div class="task-head"><span class="level l${i + 1}">${t(levels[Math.min(i, 2)])}</span></div>
            <p>${inline(L(p.task))}</p>
            <button class="ghost-btn sol-btn" type="button">${t("showSolution")}</button>
            <div class="solution" hidden>
              ${p.solution ? codeBlock(p.solution.src, p.solution.lang, false) : ""}
              ${p.note ? block(L(p.note)) : ""}
            </div>
          </div>`).join("")}

        ${H(t("sTips"), "tips")}
        <ul class="tips">
          ${(lesson.tips || []).map((tip) => {
            const kind = tip.t || "note";
            const icon = kind === "do" ? "✓" : kind === "dont" ? "!" : "i";
            return `<li class="${kind}"><span class="ti">${icon}</span><span>${inline(L(tip))}</span></li>`;
          }).join("")}
        </ul>

        ${H(t("sQuiz"), "quiz")}
        <div id="quizBox"></div>

        ${lesson.links && lesson.links.length ? `<p class="learn-more">${t("learnMore")} ${lesson.links.map((x) => `<a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.t)} ↗</a>`).join("")}</p>` : ""}

        <div class="lesson-foot">
          <button class="complete-btn" id="completeBtn" type="button"></button>
          ${pager()}
        </div>
      </article>`;

    function pager() {
      return `<nav class="pager">
        ${prev ? `<a class="prev" href="#/${s.track}/${s.id}/${prev.id}"><small>← ${t("prev")}</small>${esc(L(prev.title))}</a>` : ""}
        ${next ? `<a class="next" href="#/${s.track}/${s.id}/${next.id}"><small>${t("next")} →</small>${esc(L(next.title))}</a>`
               : `<a class="next" href="#/${s.track}/${s.id}/test"><small>${t("next")} →</small>${t("finalTest")}</a>`}
      </nav>`;
    }

    // "Show solution" buttons
    $$(".sol-btn", main).forEach((btn) => {
      btn.addEventListener("click", () => {
        const sol = btn.nextElementSibling;
        sol.hidden = !sol.hidden;
        btn.textContent = sol.hidden ? t("showSolution") : t("hideSolution");
      });
    });

    // Mini quiz — when every answer is right, the lesson is marked complete automatically
    renderQuiz($("#quizBox", main), lesson.quiz || [], (score, total) => {
      if (score === total && !state.progress[key]) setDone(true);
    });

    // Complete button
    const btn = $("#completeBtn", main);
    function paintBtn() {
      const d = !!state.progress[key];
      btn.classList.toggle("is-done", d);
      btn.textContent = d ? "✓ " + t("done") : t("markDone");
    }
    function setDone(d) {
      if (d) state.progress[key] = true; else delete state.progress[key];
      store.set("wd.progress", state.progress);
      paintBtn();
      renderSidebar(parseRoute());
      if (d) toast(t("completedToast"));
    }
    btn.addEventListener("click", () => setDone(!state.progress[key]));
    paintBtn();

    wireCopyButtons(main);
    main.focus({ preventScroll: true });
  }

  /* ---------------------------------------------------------
     9. Code blocks: highlighting, line numbers, copy button
     --------------------------------------------------------- */
  const LANG_ALIAS = { html: "markup", xml: "markup", js: "javascript", ts: "typescript", cs: "csharp", "c#": "csharp", sh: "bash", shell: "bash" };
  const LANG_LABEL = { markup: "HTML", javascript: "JavaScript", typescript: "TypeScript", csharp: "C#", sql: "SQL", css: "CSS", scss: "SCSS", bash: "Terminal", json: "JSON" };

  function codeBlock(src, lang, numbered) {
    const code = String(src || "").replace(/^\n+|\s+$/g, "");
    const g = LANG_ALIAS[lang] || lang || "markup";
    const grammar = window.Prism && Prism.languages[g];
    const highlighted = grammar ? Prism.highlight(code, grammar, g) : esc(code);
    const count = code.split("\n").length;
    const gutter = numbered ? `<div class="gutter" aria-hidden="true">${Array.from({ length: count }, (_, i) => `<span>${i + 1}</span>`).join("")}</div>` : "";
    return `<div class="codeblock">
      <div class="codeblock-head"><span class="lang">${LANG_LABEL[g] || g}</span><button class="copy-btn" type="button">${t("copy")}</button></div>
      <div class="codeblock-body">${gutter}<pre><code data-raw="${esc(code)}">${highlighted}</code></pre></div>
    </div>`;
  }

  function wireCopyButtons(root) {
    $$(".copy-btn", root).forEach((btn) => {
      btn.addEventListener("click", async () => {
        const raw = btn.closest(".codeblock").querySelector("code").getAttribute("data-raw");
        try { await navigator.clipboard.writeText(raw); }
        catch (e) { // fallback for old browsers / file:// pages
          const ta = document.createElement("textarea");
          ta.value = raw; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch (err) {}
          ta.remove();
        }
        btn.textContent = t("copied"); btn.classList.add("copied");
        setTimeout(() => { btn.textContent = t("copy"); btn.classList.remove("copied"); }, 1500);
      });
    });
  }

  /* ---------------------------------------------------------
     10. Mini quiz: instant feedback + explanation for each answer
     --------------------------------------------------------- */
  function renderQuiz(box, questions, onFinish) {
    let answered = 0, score = 0;
    box.innerHTML = questions.map((q, qi) => `
      <div class="q" data-q="${qi}">
        <div class="q-text"><span class="qn">${qi + 1}.</span>${inline(L(q.q))}</div>
        <div class="opts">${q.a.map((o, oi) => `<button class="opt" type="button" data-o="${oi}">${inline(L(o))}</button>`).join("")}</div>
      </div>`).join("") + `<div class="quiz-end"></div>`;

    $$(".q", box).forEach((qEl) => {
      const q = questions[+qEl.dataset.q];
      $$(".opt", qEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const pick = +btn.dataset.o;
          const ok = pick === q.c;
          $$(".opt", qEl).forEach((b, i) => {
            b.disabled = true;
            if (i === q.c) b.classList.add("right");
            else if (i === pick) b.classList.add("wrong");
            else b.classList.add("dim");
          });
          qEl.insertAdjacentHTML("beforeend",
            `<div class="why"><b class="${ok ? "ok" : "bad"}">${ok ? t("correct") : t("wrong")}</b> ${inline(L(q.why))}</div>`);
          answered++; if (ok) score++;
          if (answered === questions.length) {
            $(".quiz-end", box).innerHTML = `<div class="quiz-score"><span>${t("yourScore")}:</span><strong>${score} / ${questions.length}</strong>
              <button class="ghost-btn" type="button" style="margin-left:auto">${t("retry")}</button></div>`;
            $(".quiz-end button", box).addEventListener("click", () => renderQuiz(box, questions, onFinish));
            onFinish && onFinish(score, questions.length);
          }
        });
      });
    });
  }

  /* ---------------------------------------------------------
     11. Final test: 15 random questions, one at a time, score at the end
     --------------------------------------------------------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function renderTest(main, s) {
    const sKey = s.track + "/" + s.id;
    // Pool = every mini-quiz question in the subject + optional extra questions
    const pool = [];
    s.lessons.forEach((l) => (l.quiz || []).forEach((q) => pool.push(q)));
    (s.finalExtra || []).forEach((q) => pool.push(q));
    const best = state.tests[sKey];
    document.title = t("finalTest") + " · " + L(s.title);

    const head = `<div class="crumbs"><a href="#/${s.track}">${t(s.track)}</a><span>›</span><a href="#/${s.track}/${s.id}">${esc(L(s.title))}</a><span>›</span><span>${t("finalTest")}</span></div>`;

    // Intro screen
    main.innerHTML = `<div class="page">${head}
      <h1>${t("finalTest")}: ${esc(L(s.title))}</h1>
      <p class="lead">${t("testIntro")}</p>
      ${best >= 0 ? `<p class="muted">${t("best")}: <strong>${best}%</strong></p>` : ""}
      <button class="primary-btn" id="startTest" type="button" ${pool.length ? "" : "disabled"}>${t("testStart")} →</button>
    </div>`;
    $("#startTest", main).addEventListener("click", start);
    main.focus({ preventScroll: true });

    function start() {
      // pick up to 15 questions and shuffle each question's options
      const qs = shuffle(pool).slice(0, Math.min(15, pool.length)).map((q) => {
        const order = shuffle(q.a.map((_, i) => i));
        return { q: q.q, why: q.why, a: order.map((i) => q.a[i]), c: order.indexOf(q.c) };
      });
      const picks = [];
      let i = 0;

      function showQuestion() {
        const q = qs[i];
        main.innerHTML = `<div class="page">${head}
          <div class="test-card">
            <div class="test-progress"><span>${t("question")} ${i + 1} ${t("of")} ${qs.length}</span><span>${Math.round((i / qs.length) * 100)}%</span></div>
            <div class="bar" style="margin-bottom:22px"><span style="width:${(i / qs.length) * 100}%"></span></div>
            <div class="q">
              <div class="q-text">${inline(L(q.q))}</div>
              <div class="opts">${q.a.map((o, oi) => `<button class="opt" type="button" data-o="${oi}">${inline(L(o))}</button>`).join("")}</div>
            </div>
            <div id="afterPick"></div>
          </div></div>`;
        $$(".opt", main).forEach((btn) => btn.addEventListener("click", () => {
          const pick = +btn.dataset.o;
          picks[i] = pick;
          $$(".opt", main).forEach((b, k) => {
            b.disabled = true;
            if (k === q.c) b.classList.add("right"); else if (k === pick) b.classList.add("wrong"); else b.classList.add("dim");
          });
          const last = i === qs.length - 1;
          $("#afterPick", main).innerHTML = `
            <div class="why"><b class="${pick === q.c ? "ok" : "bad"}">${pick === q.c ? t("correct") : t("wrong")}</b> ${inline(L(q.why))}</div>
            <div class="btn-row"><button class="primary-btn" id="nextQ" type="button">${last ? t("finish") : t("next") + " →"}</button></div>`;
          $("#nextQ", main).addEventListener("click", () => { i++; last ? showResult() : showQuestion(); });
          $("#nextQ", main).focus();
        }));
      }

      function showResult() {
        const score = qs.filter((q, k) => picks[k] === q.c).length;
        const pct = Math.round((score / qs.length) * 100);
        if (!(state.tests[sKey] >= pct)) { state.tests[sKey] = pct; store.set("wd.tests", state.tests); }
        renderSidebar(parseRoute());
        const msg = pct >= 85 ? t("great") : pct >= 60 ? t("good") : t("keep");
        main.innerHTML = `<div class="page">${head}
          <div class="test-card">
            <div class="eyebrow">${t("result")}</div>
            <div class="result-big">${score} / ${qs.length}</div>
            <p class="lead" style="margin-bottom:6px">${pct}% — ${esc(msg)}</p>
            <p class="muted">${t("best")}: ${state.tests[sKey]}%</p>
            <div class="btn-row">
              <button class="primary-btn" id="retake" type="button">${t("retake")}</button>
              <a class="ghost-btn" href="#/${s.track}/${s.id}">${t("backToSubject")}</a>
            </div>
          </div>
          <div class="review">
            <h2 style="font-size:20px">${t("review")}</h2>
            ${qs.map((q, k) => `<div class="q">
              <div class="q-text"><span class="qn">${k + 1}.</span>${inline(L(q.q))}</div>
              <div class="opts">${q.a.map((o, oi) => `<button class="opt ${oi === q.c ? "right" : oi === picks[k] ? "wrong" : "dim"}" disabled type="button">${inline(L(o))}</button>`).join("")}</div>
              <div class="why">${inline(L(q.why))}</div>
            </div>`).join("")}
          </div></div>`;
        $("#retake", main).addEventListener("click", start);
        window.scrollTo(0, 0);
      }

      showQuestion();
    }
  }

  /* ---------------------------------------------------------
     12. Search (titles + lesson text, both tracks)
     --------------------------------------------------------- */
  let searchIndex = [];
  function buildSearchIndex() {
    searchIndex = [];
    Course.subjects.forEach((s) => s.lessons.forEach((l) => {
      const titles = [l.title && l.title.en, l.title && l.title.ka].filter(Boolean).join(" ");
      const body = isWritten(l) ? [].concat(L(l.theory)).join(" ") : "";
      searchIndex.push({
        href: `#/${s.track}/${s.id}/${l.id}`,
        title: L(l.title), where: t(s.track) + " · " + L(s.title),
        titleText: (titles + " " + (l.keywords || "")).toLowerCase(),
        bodyText: body.toLowerCase()
      });
    }));
  }

  function setupSearch() {
    const input = $("#searchInput"), box = $("#searchResults");
    let activeIdx = 0, results = [];

    function run() {
      const q = input.value.trim().toLowerCase();
      if (!q) { box.hidden = true; return; }
      results = searchIndex
        .map((it) => ({ it, score: it.titleText.includes(q) ? 2 : it.bodyText.includes(q) ? 1 : 0 }))
        .filter((x) => x.score)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12).map((x) => x.it);
      activeIdx = 0;
      box.innerHTML = results.length
        ? results.map((r, i) => `<a href="${r.href}" class="${i === 0 ? "active" : ""}">${esc(r.title)}<small>${esc(r.where)}</small></a>`).join("")
        : `<div class="empty">${t("noResults")}</div>`;
      box.hidden = false;
    }
    function close() { box.hidden = true; }

    input.addEventListener("input", run);
    input.addEventListener("focus", run);
    input.addEventListener("keydown", (e) => {
      const links = $$("a", box);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!links.length) return;
        activeIdx = (activeIdx + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach((a, i) => a.classList.toggle("active", i === activeIdx));
        links[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && links[activeIdx]) {
        location.hash = links[activeIdx].getAttribute("href");
        input.value = ""; close(); input.blur();
      } else if (e.key === "Escape") { close(); input.blur(); }
    });
    box.addEventListener("click", (e) => { if (e.target.closest("a")) { input.value = ""; close(); } });
    document.addEventListener("click", (e) => { if (!e.target.closest("#search")) close(); });
    // Press "/" anywhere to jump into search
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }

  /* ---------------------------------------------------------
     13. Toast message
     --------------------------------------------------------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.hidden = true), 1800);
  }

  /* ---------------------------------------------------------
     14. Start
     --------------------------------------------------------- */
  async function start() {
    setupTopbar();
    await loadCourse();
    buildSearchIndex();
    setupSearch();
    window.addEventListener("hashchange", render);
    render();
  }
  start();
})();
