/* Renders every page from window.SITE (js/data.js). Each HTML page sets <body data-page="...">. */
(function () {
  "use strict";
  const S = window.SITE;

  /* ---------- helpers ---------- */
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const svg = (paths, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const I = {
    mail: (c) => svg('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>', c),
    phone: (c) => svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>', c),
    pin: (c) => svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>', c),
    linkedin: (c) => svg('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>', c),
    folder: (c) => svg('<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>', c),
    chev: (c = "") => svg('<path d="M5 12h14"/><path class="v" d="M12 5v14"/>', "chev " + c), // plus; becomes minus when open
    ext: (c) => svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/>', c),
    send: (c) => svg('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>', c),
    menu: (c) => svg('<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>', c),
    x: (c) => svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', c),
  };
  const tags = (items, cls = "") => `<div class="tags">${items.map((t) => `<span class="tag ${cls}">${esc(t)}</span>`).join("")}</div>`;
  const dashList = (items) => `<ul class="dash-list">${items.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  /** Accordion: btnCls styles the header button; group = only one open at a time among siblings. */
  const acc = ({ cls = "", btnCls = "", head, body, group = false, delay = 0, reveal = false }) => `
    <div class="acc ${cls}${reveal ? " reveal" : ""}"${group ? " data-group" : ""}${delay ? ` style="transition-delay:${delay}s"` : ""}>
      <button class="acc-btn ${btnCls}" aria-expanded="false">${head}</button>
      <div class="acc-panel"><div>${body}</div></div>
    </div>`;
  const header = (eyebrow, title, extra = "") =>
    `<div class="reveal"><p class="eyebrow">${esc(eyebrow)}</p><h2 class="h2${extra ? " tight" : ""}">${esc(title)}</h2>${extra}</div>`;

  /* ---------- nav ---------- */
  const NAV = [
    ["About", "index.html", "home"],
    ["Experience", "experience.html", "experience"],
    ["Projects", "projects.html", "projects"],
    ["Skills", "skills.html", "skills"],
    ["Education", "education.html", "education"],
    ["Certifications", "certifications.html", "certifications"],
    ["Contact", "contact.html", "contact"],
  ];
  const nav = (page) => `
    <header class="nav" id="nav">
      <div class="nav-inner">
        <a class="brand" href="index.html">SHW</a>
        <nav class="nav-links">${NAV.map(([l, h, p]) => `<a class="nav-link${p === page ? " active" : ""}" href="${h}">${l}</a>`).join("")}</nav>
        <a class="btn-outline" href="contact.html">Get in Touch</a>
        <button class="menu-btn" id="menuBtn" aria-label="Toggle menu">${I.menu()}</button>
      </div>
      <div class="mobile-menu"><div><nav>${NAV.map(([l, h]) => `<a class="mobile-link" href="${h}">${l}</a>`).join("")}</nav></div></div>
    </header>`;

  /* ---------- sections ---------- */
  const hero = () => `
    <section class="hero"><div class="hero-inner">
      <div class="avatar-wrap"><img class="avatar" src="assets/img/profile.png?v=5" alt="${esc(S.name)}"><span class="avatar-dot"></span></div>
      <p class="kicker">Portfolio — 2026</p>
      <h1>${esc(S.name)}</h1>
      <p class="roles">Business Analyst (Implementation & QA)</p>
      <p class="intro">Results-driven Business Analyst with 2+ years bridging business requirements and technical teams across healthcare, logistics, and finance sectors.</p>
      <div class="hero-links">
        <a href="mailto:${esc(S.email)}">${I.mail("ico-sm")} ${esc(S.email)}</a>
        <a href="tel:${S.phone.replace(/\s/g, "")}">${I.phone("ico-sm")} ${esc(S.phone)}</a>
        <span>${I.pin("ico-sm")} ${esc(S.location)}</span>
        <a href="${esc(S.linkedin)}" target="_blank" rel="noopener noreferrer">${I.linkedin("ico-sm")} LinkedIn</a>
      </div>
    </div></section>`;

  const skills = () => {
    const row = (label, items, cls) =>
      `<div class="rule">${acc({ btnCls: "fade row-btn", head: `<span class="label">${esc(label)}</span>${I.chev()}`, body: `<div style="padding-bottom:2rem">${tags(items, cls)}</div>` })}</div>`;
    return `
    <section class="section tint-30"><div class="container">
      ${header("Expertise", "Skills")}
      ${row("Core Competencies", S.coreCompetencies)}
      ${row("HRIS Module Expertise", S.hrisModules)}
      ${row("Technical Skills", S.technicalSkills)}
      ${row("Interests & Hobbies", S.interests, "body")}
      <div class="rule"></div>
    </div></section>`;
  };

  const recItem = (r, i) => {
    const preview = r.text.length > 120 ? r.text.slice(0, 120) + "…" : r.text;
    const role = [r.role, r.company].filter(Boolean).join(" · ");
    return `<div class="rule">${acc({
      reveal: true, delay: i * 0.05, btnCls: "fade rec-btn",
      head: `<div><p class="rec-name">${esc(r.name)}</p><p class="rec-role">${esc(role)}</p><p class="rec-rel">${esc(r.relation)}</p>
             <p class="quote rec-preview">${esc(preview)}</p></div>${I.chev()}`,
      body: `<p class="quote indent rec-body">${esc(r.text)}</p>`,
    })}</div>`;
  };

  const recommendations = () => {
    const field = (name, label, ph) =>
      `<div><label for="rec-${name}">${label}</label><input id="rec-${name}" name="${name}" placeholder="${esc(ph)}"${name === "name" ? " required" : ""}></div>`;
    return `
    <section class="section tint-20"><div class="container">
      ${header("Testimonials", "Recommendations",
        `<p class="lead">From colleagues, clients, and collaborators. Also on <a href="${esc(S.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>`)}
      <div id="recList">${S.recommendations.map(recItem).join("")}<div class="rule"></div></div>
      <div class="leave acc">
        <button class="acc-btn text-btn" aria-expanded="false" style="width:auto">${I.chev()} Leave a Recommendation</button>
        <div class="acc-panel"><div>
          <form class="form" id="recForm">
            <div class="form-grid">
              ${field("name", "Name *", "Jane Smith")}${field("role", "Role", "Project Manager")}
              ${field("company", "Company", "Qutiq Myanmar Co. Ltd")}${field("relation", "Relation", "Former colleague")}
            </div>
            <div><label for="rec-text">Recommendation *</label><textarea id="rec-text" name="text" rows="5" required placeholder="Share your experience working with ${esc(S.name)}..."></textarea></div>
            <input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
            <button type="submit" class="submit">${I.send("ico-sm")} Submit</button>
          </form>
        </div></div>
        <p class="note" id="recNote" hidden></p>
      </div>
    </div></section>`;
  };

  const contact = () => {
    const links = [
      [I.mail, S.email, `mailto:${S.email}`],
      [I.phone, S.phone, `tel:${S.phone.replace(/\s/g, "")}`],
      [I.linkedin, "LinkedIn", S.linkedin],
      [I.folder, "Supporting Documents", S.documents],
    ];
    return `
    <section class="section"><div class="container">
      ${header("Contact", "Let's Connect",
        `<p class="lead" style="margin-top:1.5rem">Open to opportunities in project coordination, business analysis, and HRIS consulting across Southeast Asia.</p>`)}
      <button class="avail" id="avail"><span class="dot"></span><span>Check availability</span></button>
      <div>
        ${links.map(([ic, label, href]) =>
          `<a class="contact-row" href="${esc(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${ic()}<span>${esc(label)}</span></a>`).join("")}
        <div class="rule"></div>
      </div>
      <div class="contact-meta">${I.pin("ico-sm")}<span>${esc(S.location)}</span><span class="sep">·</span><span>${S.languages.map((l) => esc(l.name)).join(" · ")}</span></div>
      <p class="footer">© ${new Date().getFullYear()} ${esc(S.name)}</p>
    </div></section>`;
  };

  const experience = () => {
    const client = (c) => acc({
      cls: "client", group: true,
      head: `<span class="client-name">${esc(c.name)}<span class="sector">${esc(c.sector)}</span></span>${I.chev("ico-sm")}`,
      body: `<div class="client-body">${dashList(c.points)}</div>`,
    });
    const role = (r, i) => `<div class="rule">${acc({
      reveal: true, delay: i * 0.05, btnCls: "role-btn",
      head: `<div><span class="meta">${esc(r.period)}</span><h3 class="h3 lg" style="margin-top:.25rem">${esc(r.title)}</h3><p class="sub">${esc(r.company)}</p></div>${I.chev()}`,
      body: `<div class="indent role-body"><p class="summary">${esc(r.summary)}</p><div>${r.clients.map(client).join("")}</div></div>`,
    })}</div>`;
    const box = (label, items) => acc({
      cls: "box", head: `<span class="box-label">${esc(label)}</span>${I.chev()}`,
      body: `<div class="box-body pad" style="padding-top:.5rem">${tags(items)}</div>`,
    });
    return `
    <section class="section"><div class="container">
      ${header("Career", "Professional Experience")}
      <div>${S.experience.map(role).join("")}<div class="rule"></div></div>
      <div class="extras">
        ${box("Core Competencies", S.coreCompetencies)}${box("HRIS Module Expertise", S.hrisModules)}${box("Technical Skills", S.technicalSkills)}
      </div>
    </div></section>`;
  };

  const projects = () => {
    const viewer = (c) => !c.screens?.length ? "" : `
      <div class="viewer">
        <div class="viewer-main"><img src="${esc(c.screens[0])}" alt="${esc(c.name)} screen 1" loading="lazy"></div>
        <div class="thumbs">${c.screens.map((s, i) =>
          `<button class="thumb${i === 0 ? " active" : ""}" data-src="${esc(s)}" data-alt="${esc(c.name)} screen ${i + 1}" aria-label="Show screen ${i + 1}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join("")}</div>
      </div>`;
    const isWeb = (u) => /^https?:/.test(u);
    const live = (c) => c.portfolioUrl && isWeb(c.portfolioUrl)
      ? `<a class="live-btn" href="${esc(c.portfolioUrl)}" target="_blank" rel="noopener noreferrer">${I.ext("ico-sm")} Open the Live System</a>` : "";
    const sub = (c) => `<div class="rule">${acc({
      group: true, btnCls: "fade sub-btn",
      head: `<div><p class="client-name">${esc(c.name)}</p><p class="sub-sector">${esc(c.sector)}</p></div>${I.chev()}`,
      body: `<div class="indent sub-body">${live(c)}${viewer(c)}<div class="mb-4">${dashList(c.points)}</div><div class="mb-4">${tags(c.modules, "sm")}</div>
        ${c.portfolioUrl && !isWeb(c.portfolioUrl) ? `<a class="link-u" href="${esc(c.portfolioUrl)}" target="_blank" rel="noopener noreferrer">${I.ext("ico-sm")} View Full Case Study</a>` : ""}</div>`,
    })}</div>`;
    const group = (g, i) => `<div class="rule">${acc({
      reveal: true, delay: i * 0.05, btnCls: "fade proj-btn",
      head: `<div><p class="meta">${esc(g.period)} · ${esc(g.org)}</p><h3 class="h3 lg">${esc(g.title)}</h3></div>${I.chev()}`,
      body: `<div class="indent proj-body"><p class="summary">${esc(g.overview)}</p>${g.clients.map(sub).join("")}</div>`,
    })}</div>`;
    return `
    <section class="section"><div class="container">
      ${header("Portfolio", "Key Projects")}
      <div>${S.projects.map(group).join("")}<div class="rule"></div></div>
    </div></section>`;
  };

  const education = () => {
    const degree = (e, i) => `
      <div class="edu reveal" style="transition-delay:${i * 0.05}s">
        <div class="edu-head">
          <div><p class="meta">${esc(e.period)}</p><h3 class="h3">${esc(e.title)}</h3><p class="school">${esc(e.school)}</p></div>
          <span class="status${e.status === "In Progress" ? " live" : ""}">${esc(e.status)}</span>
        </div>
        ${e.courses.length ? tags(e.courses, "sm") : ""}
      </div>`;
    const box = (label, body) => acc({ cls: "box", head: `<span class="box-label">${esc(label)}</span>${I.chev()}`, body: `<div class="box-body">${body}</div>` });
    return `
    <section class="section"><div class="container">
      ${header("Foundation", "Education & Leadership")}
      <div>${S.education.map(degree).join("")}<div class="rule"></div></div>
      <div style="margin-top:4rem">
        ${box("Leadership & Events", `<div class="pad">
          <div class="seminar"><img src="assets/img/seminar-kmutt.jpg" alt="Seminar Presentation" loading="lazy"><p class="caption">Academic Seminar — KMUTT</p></div>
          ${S.leadership.map((l) => `<div class="lead-item"><p class="t">${esc(l.role)}</p><p class="e">${esc(l.event)}</p><p class="d">${esc(l.desc)}</p></div>`).join("")}
        </div>`)}
        ${box("Corporate Event Gallery", `<div class="pad"><div class="gallery">${S.gallery.flatMap((g) =>
          g.photos.map((p) => `<div><img src="${esc(p.url)}" alt="${esc(g.label)}" style="object-position:${esc(p.pos)}" loading="lazy"></div>`)).join("")}</div></div>`)}
        ${box("Languages", `<div class="pad langs">${S.languages.map((l) => `<div>${esc(l.name)}<span>${esc(l.level)}</span></div>`).join("")}</div>`)}
        ${box("Technical Skills", `<div class="pad">${tags(S.technicalSkills)}</div>`)}
        ${box("Student Volunteer & Cultural Performer", `<div class="pad">${dashList(S.volunteer)}</div>`)}
      </div>
    </div></section>`;
  };

  const certifications = () => {
    const cert = (c, i) => `<div class="rule">${acc({
      reveal: true, delay: i * 0.05, btnCls: "fade cert-btn",
      head: `<div><p class="meta">${esc(c.issuer)} · ${esc(c.date)}</p><h3 class="h3">${esc(c.title)}</h3><p class="sub">${esc(c.platform)}</p></div>${I.chev()}`,
      body: `<div class="indent cert-body"><p class="summary" style="margin-bottom:1rem">${esc(c.desc)}</p>
        ${c.verifyUrl ? `<a class="verify" href="${esc(c.verifyUrl)}" target="_blank" rel="noopener noreferrer">Verify Certificate ${I.ext()}</a>` : ""}</div>`,
    })}</div>`;
    return `
    <section class="section"><div class="container">
      ${header("Credentials", "Certifications")}
      <div>${S.certifications.map(cert).join("")}<div class="rule"></div></div>
    </div></section>`;
  };

  /* ---------- pages ---------- */
  const PAGES = {
    home: () => hero() + skills() + recommendations() + contact(),
    experience: () => `<div class="page">${experience()}</div>`,
    projects: () => `<div class="page">${projects()}</div>`,
    skills: () => `<div class="page">${skills()}</div>`,
    education: () => `<div class="page">${education()}</div>`,
    certifications: () => `<div class="page">${certifications()}</div>`,
    recommendations: () => `<div class="page">${recommendations()}</div>`,
    contact: () => `<div class="page">${contact()}</div>`,
  };

  const page = document.body.dataset.page || "home";
  document.getElementById("app").innerHTML = nav(page) + `<main>${(PAGES[page] || PAGES.home)()}</main>`;

  /* ---------- behaviour ---------- */
  const navEl = document.getElementById("nav");
  const onScroll = () => navEl.classList.toggle("solid", window.scrollY > 20 || navEl.classList.contains("menu-open"));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = document.getElementById("menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = navEl.classList.toggle("menu-open");
    menuBtn.innerHTML = open ? I.x() : I.menu();
    onScroll();
  });

  document.addEventListener("click", (e) => {
    // accordions
    const btn = e.target.closest(".acc-btn");
    if (btn) {
      const item = btn.parentElement;
      const opening = !item.classList.contains("open");
      if (opening && item.hasAttribute("data-group")) {
        // close sibling items in the same list (one open at a time)
        const parent = item.parentElement;
        const list = parent.classList.contains("rule") ? parent.parentElement : parent;
        list.querySelectorAll(":scope > .acc.open[data-group], :scope > .rule > .acc.open[data-group]").forEach((o) => {
          o.classList.remove("open");
          o.firstElementChild.setAttribute("aria-expanded", "false");
        });
      }
      item.classList.toggle("open", opening);
      btn.setAttribute("aria-expanded", String(opening));
      return;
    }
    // project screenshot thumbnails
    const thumb = e.target.closest(".thumb");
    if (thumb) {
      const viewer = thumb.closest(".viewer");
      const main = viewer.querySelector(".viewer-main img");
      main.src = thumb.dataset.src;
      main.alt = thumb.dataset.alt;
      viewer.querySelectorAll(".thumb").forEach((t) => t.classList.toggle("active", t === thumb));
      return;
    }
    // availability toggle
    const avail = e.target.closest("#avail");
    if (avail) {
      const on = avail.classList.toggle("on");
      avail.lastElementChild.textContent = on ? "Available for new engagements" : "Check availability";
    }
  });

  // fade-in on scroll (once)
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Recommendations: saved to Supabase (see supabase-setup.sql) and shown once approved.
  // If Supabase isn't configured in data.js, the form falls back to opening an email.
  const db = S.supabase && S.supabase.url && S.supabase.anonKey ? S.supabase : null;
  const dbFetch = (query, opts = {}) =>
    fetch(`${db.url.replace(/\/$/, "")}/rest/v1/recommendations${query}`, {
      ...opts,
      headers: { apikey: db.anonKey, Authorization: `Bearer ${db.anonKey}`, "Content-Type": "application/json", ...opts.headers },
    });

  const list = document.getElementById("recList");
  if (list && db) {
    dbFetch("?select=name,role,company,relation,text,date&status=eq.approved&order=created_at.desc")
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        if (!rows.length) return;
        const start = S.recommendations.length;
        list.lastElementChild.insertAdjacentHTML("beforebegin", rows.map((r, i) =>
          recItem({ ...r, relation: [r.relation, r.date].filter(Boolean).join(" · ") }, start + i)).join(""));
        list.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
      })
      .catch(() => {});
  }

  // Email alert to the site owner via Web3Forms (web3forms.com). Fire-and-forget:
  // the recommendation is already saved, so a failed alert never bothers the visitor.
  const notifyOwner = (r) => {
    if (!S.web3formsKey) return;
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: S.web3formsKey,
        subject: `New portfolio recommendation from ${r.name}`,
        from_name: "Saung Hnin Wai Portfolio",
        Name: r.name, Role: r.role || "-", Company: r.company || "-", Relation: r.relation || "-",
        Recommendation: r.text,
        "To approve": "Supabase dashboard → Porfolio → Table Editor → recommendations → set status to approved",
      }),
    }).catch(() => {});
  };

  const form = document.getElementById("recForm");
  if (form) {
    const note = document.getElementById("recNote");
    const say = (msg) => { note.textContent = msg; note.hidden = false; setTimeout(() => (note.hidden = true), 8000); };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const name = d.name.trim(), text = d.text.trim();
      if (!name || !text) return;
      if (d.website) { form.reset(); return; } // spam bot
      if (!db) {
        const body = `Name: ${name}\nRole: ${d.role}\nCompany: ${d.company}\nRelation: ${d.relation}\n\n${text}`;
        window.location.href = `mailto:${S.email}?subject=${encodeURIComponent("Recommendation from " + name)}&body=${encodeURIComponent(body)}`;
        form.reset();
        say("Thank you — your email app will open so you can send your recommendation.");
        return;
      }
      const btn = form.querySelector(".submit");
      btn.disabled = true;
      try {
        const res = await dbFetch("", {
          method: "POST",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            name, text,
            role: d.role.trim(), company: d.company.trim(), relation: d.relation.trim(),
            date: new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
          }),
        });
        if (!res.ok) throw new Error(res.status);
        notifyOwner({ name, text, role: d.role.trim(), company: d.company.trim(), relation: d.relation.trim() });
        form.reset();
        say("Thank you — your recommendation is under review.");
      } catch {
        say(`Sorry, that didn't send. Please try again, or email ${S.email}.`);
      } finally {
        btn.disabled = false;
      }
    });
  }

})();
