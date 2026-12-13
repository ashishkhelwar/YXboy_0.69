/* Renders the home, news, blog and article views from window.POSTS. No build step. */
(function () {
  "use strict";
  const POSTS = (window.POSTS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
  const $ = (s, root = document) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const words = p => p.body.map(b => typeof b === "string" ? b : (b.h || b.quote || (b.list || []).join(" "))).join(" ").split(/\s+/).length;
  const readMins = p => Math.max(1, Math.round(words(p) / 220));
  const link = p => `article.html?p=${encodeURIComponent(p.slug)}`;

  /* ---------- theme toggle (remembered per browser) ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
  const themeBtn = $("#theme");
  if (themeBtn) {
    const label = () => {
      const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      themeBtn.textContent = dark ? "Light mode" : "Dark mode";
    };
    label();
    themeBtn.addEventListener("click", () => {
      const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      label();
    });
  }
  const today = $("#today");
  if (today) today.textContent = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  /* ---------- generated cover art: a pattern seeded by the slug ---------- */
  function cover(p) {
    // Metro-style route map seeded by the slug: a signal-yellow line with stops on a dark ground.
    let h = 0; for (const c of p.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296;
    const pts = [[-10, 40 + rnd() * 100]];
    for (let i = 1; i <= 3; i++) pts.push([i * 85 + rnd() * 30, 30 + rnd() * 110]);
    pts.push([340, 40 + rnd() * 100]);
    const d = "M" + pts.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join(" L");
    const [a, b] = [pts[1], pts[3]];
    const alt = `M${a[0].toFixed(0)} ${a[1].toFixed(0)} L${a[0].toFixed(0)} 150 L${b[0].toFixed(0)} 150 L${b[0].toFixed(0)} ${b[1].toFixed(0)}`;
    const stops = pts.slice(1, 4).map(([x, y]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" fill="#ffffff" stroke="#111111" stroke-width="3"/>`).join("");
    const line = p.type === "news" ? "#ffcc1f" : "#4cc3d9";
    return `<div class="cover" aria-hidden="true"><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
      <path d="${alt}" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="10 8" opacity=".45"/>
      <path d="${d}" fill="none" stroke="${line}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>${stops}
      <text x="14" y="168" font-family="'Barlow Condensed', 'Arial Narrow', sans-serif" font-weight="800" font-size="20" letter-spacing="2" fill="#ffffff">${esc(p.category.toUpperCase())}</text></svg></div>`;
  }

  const kicker = p => `<span class="kicker ${p.type === "blog" ? "blog" : ""}">${p.type === "blog" ? "Blog" : "News"} · ${esc(p.category)}</span>`;
  const meta = p => `<span class="meta">${esc(p.author)} · <time datetime="${p.date}">${fmtDate(p.date)}</time> · ${readMins(p)} min read</span>`;
  const card = p => `<article class="card">${cover(p)}${kicker(p)}<h3><a href="${link(p)}">${esc(p.title)}</a></h3><p>${esc(p.dek)}</p>${meta(p)}</article>`;

  /* ---------- list pages: index.html (data-view="home" | "news" | "blog") ---------- */
  const listRoot = $("#list-root");
  if (listRoot) {
    const params = new URLSearchParams(location.search);
    const view = params.get("view") || "home";
    document.querySelectorAll(".nav a[data-view]").forEach(a => { if (a.dataset.view === view) a.setAttribute("aria-current", "page"); });
    const pool = view === "home" ? POSTS : POSTS.filter(p => p.type === view);
    const cats = [...new Set(pool.map(p => p.category))].sort();
    let cat = params.get("cat") || "All", q = params.get("q") || "";

    const chips = $("#chips");
    chips.innerHTML = ["All", ...cats].map(c => `<button type="button" class="chip" aria-pressed="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
    chips.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      cat = b.dataset.cat;
      chips.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
      render();
    });
    const search = $("#search");
    search.value = q;
    search.addEventListener("input", () => { q = search.value; render(); });

    const titles = { home: "Latest", news: "News", blog: "Blog" };
    document.title = (view === "home" ? "City Desk · News and blogs" : `${titles[view]} · City Desk`);

    function render() {
      const needle = q.trim().toLowerCase();
      const hits = pool.filter(p => (cat === "All" || p.category === cat) &&
        (!needle || (p.title + " " + p.dek + " " + p.category + " " + p.author).toLowerCase().includes(needle)));
      const filtering = cat !== "All" || needle;
      let html = "";
      const lead = !filtering && view !== "blog" ? (hits.find(p => p.featured) || hits[0]) : null;
      if (lead) {
        html += `<section class="lead" aria-label="Top story">${cover(lead)}<div>${kicker(lead)}
          <h2><a href="${link(lead)}">${esc(lead.title)}</a></h2><p>${esc(lead.dek)}</p>${meta(lead)}</div></section>`;
      }
      const rest = hits.filter(p => p !== lead);
      const groups = view === "home" && !filtering
        ? [["News", rest.filter(p => p.type === "news"), "news"], ["From the blog", rest.filter(p => p.type === "blog"), "blog"]]
        : [[filtering ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : titles[view], rest, null]];
      groups.forEach(([name, list, more]) => {
        if (!list.length && !filtering) return;
        html += `<section class="section"><div class="section-head"><h2>${esc(name)}</h2>${more ? `<a class="meta" href="?view=${more}">See all</a>` : ""}</div>`;
        html += list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<div class="empty">Nothing matches that search. Try another word or pick “All”.</div>`;
        html += `</section>`;
      });
      listRoot.innerHTML = html;
      const u = new URL(location.href);
      cat === "All" ? u.searchParams.delete("cat") : u.searchParams.set("cat", cat);
      needle ? u.searchParams.set("q", q) : u.searchParams.delete("q");
      history.replaceState(null, "", u);
    }
    render();
  }

  /* ---------- sidebar: most recent + newsletter ---------- */
  const top = $("#toplist");
  if (top) top.innerHTML = POSTS.slice(0, 5).map(p => `<li><div><a href="${link(p)}">${esc(p.title)}</a><div class="meta">${fmtDate(p.date)}</div></div></li>`).join("");
  const nl = $("#newsletter");
  if (nl) nl.addEventListener("submit", e => {
    e.preventDefault();
    $("#nl-msg").textContent = "Thanks. Connect this form to your email service to start collecting sign-ups.";
  });

  /* ---------- article page ---------- */
  const artRoot = $("#article-root");
  if (artRoot) {
    const slug = new URLSearchParams(location.search).get("p");
    const p = POSTS.find(x => x.slug === slug);
    if (!p) {
      artRoot.innerHTML = `<div class="article"><h1>Story not found</h1><p>The link may be old or mistyped. <a href="index.html">Go to the front page</a>.</p></div>`;
      return;
    }
    document.title = `${p.title} · City Desk`;
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = p.dek;
    const body = p.body.map(b => {
      if (typeof b === "string") return `<p>${esc(b)}</p>`;
      if (b.h) return `<h2>${esc(b.h)}</h2>`;
      if (b.quote) return `<blockquote>${esc(b.quote)}${b.by ? `<cite>${esc(b.by)}</cite>` : ""}</blockquote>`;
      if (b.list) return `<ul>${b.list.map(li => `<li>${esc(li)}</li>`).join("")}</ul>`;
      return "";
    }).join("");
    const related = POSTS.filter(x => x !== p && (x.category === p.category || x.type === p.type)).slice(0, 3);
    artRoot.innerHTML = `
      <article class="article">
        ${kicker(p)}
        <h1>${esc(p.title)}</h1>
        <p class="dek">${esc(p.dek)}</p>
        <div class="byline">
          <span class="meta">By <b>${esc(p.author)}</b></span>
          <span class="meta"><time datetime="${p.date}">${fmtDate(p.date)}</time> · ${readMins(p)} min read</span>
          <button type="button" class="icon-btn" id="share">Copy link</button>
        </div>
        ${cover(p)}
        <div class="prose" style="margin-top:24px">${body}</div>
      </article>
      ${related.length ? `<section class="section related"><div class="section-head"><h2>Read next</h2></div><div class="grid">${related.map(card).join("")}</div></section>` : ""}`;
    $("#share").addEventListener("click", async e => {
      const btn = e.currentTarget;
      try { await navigator.clipboard.writeText(location.href); btn.textContent = "Link copied"; }
      catch (err) { prompt("Copy this link:", location.href); }
      setTimeout(() => (btn.textContent = "Copy link"), 2000);
    });
    const bar = $(".progress");
    const onScroll = () => {
      const a = $(".article"), r = a.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      bar.style.width = (pct * 100).toFixed(1) + "%";
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
})();
