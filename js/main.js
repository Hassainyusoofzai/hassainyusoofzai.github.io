/* ============================================================
   Hassan Yusoofzai — Portfolio interactions
   ============================================================ */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  gsap.registerPlugin(ScrollTrigger);

  /* ----------------------------------------------------------
     1. RENDER CONTENT FROM data.js
  ---------------------------------------------------------- */
  function renderTabs() {
    const wrap = $("#workTabs");
    wrap.innerHTML = PROJECT_CATEGORIES.map(
      (c, i) =>
        `<button class="work__tab${i === 0 ? " is-active" : ""}" data-cat="${c.id}" role="tab" data-cursor="hover">${c.label}</button>`
    ).join("");
  }

  function cardHTML(p, i) {
    const n = String(i + 1).padStart(2, "0");
    const tags = p.tags.map((t) => `<span>${t}</span>`).join("");
    return `
      <article class="card" data-cat="${p.cat}" data-cursor="hover">
        <span class="card__num">${n}</span>
        <div class="card__media">
          <img src="${p.img}" alt="${p.title} — design by Hassan Yusoofzai" loading="lazy" />
        </div>
        <div class="card__overlay">
          <h3 class="card__title">${p.title}</h3>
          <div class="card__tags">${tags}</div>
        </div>
      </article>`;
  }

  function renderProjects(cat = "all") {
    const grid = $("#workGrid");
    const list = cat === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
    grid.innerHTML = list.map(cardHTML).join("");
    if (!prefersReduced) {
      gsap.fromTo(
        grid.querySelectorAll(".card"),
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, clearProps: "transform" }
      );
    }
    refreshScroll();
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = SKILLS.map(
      (g) => `
      <div class="skill-group" data-reveal>
        <h3 class="skill-group__title">${g.group}</h3>
        ${g.items
          .map(
            (s) => `
          <div class="skill-row">
            <div class="skill-row__top">
              <span class="skill-row__name">${s.name}</span>
              <span class="skill-row__pct">${s.level}%</span>
            </div>
            <div class="skill-row__bar"><span class="skill-row__fill" data-level="${s.level}"></span></div>
          </div>`
          )
          .join("")}
      </div>`
    ).join("");
  }

  function renderProcess() {
    $("#processSwitch").innerHTML = PROCESS.map(
      (p, i) =>
        `<button class="process__tab${i === 0 ? " is-active" : ""}" data-proc="${p.id}" role="tab" data-cursor="hover"><i>${p.icon}</i>${p.label}</button>`
    ).join("");
    paintProcess(PROCESS[0].id);
  }

  function paintProcess(id) {
    const proc = PROCESS.find((p) => p.id === id);
    const panel = $("#processPanel");
    panel.innerHTML = proc.steps
      .map(
        (s, i) => `
      <div class="pstep">
        <span class="pstep__idx">0${i + 1}</span>
        <h4 class="pstep__t">${s.t}</h4>
        <p class="pstep__d">${s.d}</p>
      </div>`
      )
      .join("");
    if (!prefersReduced) {
      gsap.fromTo(
        panel.querySelectorAll(".pstep"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.08 }
      );
    }
  }

  function renderTestimonials() {
    const dbl = TESTIMONIALS.concat(TESTIMONIALS);
    $("#quotesMarquee").innerHTML = dbl
      .map(
        (t) => `
      <blockquote class="qcard">
        <p class="qcard__quote">&ldquo;${t.quote}&rdquo;</p>
        <div class="qcard__who">
          <span class="qcard__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span class="qcard__name">${t.name}</span>
          <span class="qcard__role">${t.role}</span>
        </div>
      </blockquote>`
      )
      .join("");
  }

  /* ----------------------------------------------------------
     2. LOCOMOTIVE + SCROLLTRIGGER
  ---------------------------------------------------------- */
  let loco = null;
  const scrollEl = $("#scroll");

  function initSmoothScroll() {
    if (prefersReduced || isTouch) {
      // Native scroll fallback — keep it simple & reliable
      document.documentElement.classList.remove("has-scroll-smooth");
      return;
    }
    loco = new LocomotiveScroll({
      el: scrollEl,
      smooth: true,
      lerp: 0.08,
      multiplier: 0.9,
      tablet: { smooth: true },
      smartphone: { smooth: false },
    });

    loco.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(scrollEl, {
      scrollTop(value) {
        return arguments.length
          ? loco.scrollTo(value, { duration: 0, disableLerp: true })
          : loco.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: scrollEl.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.defaults({ scroller: scrollEl });
    ScrollTrigger.addEventListener("refresh", () => loco && loco.update());
    window.__loco = loco; // debug/testing hook
  }

  function refreshScroll() {
    ScrollTrigger.refresh();
    if (loco) loco.update();
  }

  // Anchor links -> locomotive scrollTo
  function wireAnchors() {
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        closeMenu();
        if (loco) loco.scrollTo(target, { offset: -10 });
        else target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      });
    });
  }

  /* ----------------------------------------------------------
     3. LOADER + HERO INTRO
  ---------------------------------------------------------- */
  function splitToChars(el) {
    const text = el.textContent;
    el.textContent = "";
    const frag = document.createDocumentFragment();
    text.split("").forEach((ch) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.display = "inline-block";
      s.style.willChange = "transform";
      frag.appendChild(s);
    });
    el.appendChild(frag);
    return el.querySelectorAll("span");
  }

  function runLoader() {
    const loader = $("#loader");
    const count = $("#loaderCount");

    if (prefersReduced) {
      loader.style.display = "none";
      revealHero();
      return;
    }

    const obj = { v: 0 };
    const tl = gsap.timeline();
    tl.to(obj, {
      v: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate() { count.textContent = Math.round(obj.v); },
    })
      .to(".loader__inner", { y: -20, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.15")
      .to(loader, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.1")
      .set(loader, { display: "none" })
      .add(revealHero, "-=0.5");
  }

  function revealHero() {
    const words = $$("[data-split]");
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    words.forEach((w) => {
      const chars = splitToChars(w);
      tl.from(chars, { yPercent: 120, duration: 1.1, stagger: 0.03 }, w.dataset.split === "" ? "<0.08" : "<0.08");
    });

    tl.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.9, stagger: 0.12 }, "-=0.7")
      .from(".hero__marquee", { opacity: 0, duration: 0.8 }, "<")
      .from(".hero__scroll", { opacity: 0, duration: 0.8 }, "<")
      // release line clipping so cursor parallax on the title isn't cut off
      .set(".hero__title .line", { overflow: "visible" });
  }

  /* ----------------------------------------------------------
     4. SCROLL REVEALS + STATS
  ---------------------------------------------------------- */
  function animateCount(el) {
    if (el._counted) return;
    el._counted = true;
    const end = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (prefersReduced) { el.textContent = end + suffix; return; }
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 1.8, ease: "power2.out",
      onUpdate() { el.textContent = Math.round(obj.v) + suffix; },
    });
  }

  function revealNow(el) {
    el.classList.add("is-in");
    if (el.dataset.count !== undefined) animateCount(el);
    if (el.classList.contains("skill-row__fill")) {
      if (prefersReduced) el.style.width = el.dataset.level + "%";
      else gsap.to(el, { width: el.dataset.level + "%", duration: 1.2, ease: "power3.out" });
    }
  }

  // Reveal via IntersectionObserver — reliable even with Locomotive's transforms,
  // so nothing gets "stuck hidden" on scroll.
  function initReveals() {
    const targets = $$("[data-reveal], .stat__num, .skill-row__fill");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(revealNow);
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          revealNow(e.target);
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    targets.forEach((el) => io.observe(el));

    // Failsafe: anything already in the viewport on load reveals immediately.
    requestAnimationFrame(() => {
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) revealNow(el);
      });
    });

    // Hero grid parallax (scrub) — safe, never hides content.
    if (!prefersReduced) {
      gsap.to(".hero__grid", {
        yPercent: 16, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
    }
  }

  // Nav: translucent solid state after scrolling past the hero top
  function initNavScroll() {
    const nav = $("#nav");
    const apply = (y) => nav.classList.toggle("nav--solid", y > 60);
    if (loco) loco.on("scroll", (a) => apply(a.scroll.y));
    else {
      const h = () => apply(window.pageYOffset);
      window.addEventListener("scroll", h, { passive: true });
      h();
    }
  }

  // Hero: cursor-driven parallax on the title, content, glow and grid
  function initHeroInteractive() {
    if (isTouch || prefersReduced) return;
    const hero = $("#hero");
    const glow = $(".hero__glow");
    const grid = $(".hero__grid");
    if (!hero) return;

    gsap.set(glow, { xPercent: -50, yPercent: -50 });
    const gX = gsap.quickTo(glow, "x", { duration: 1, ease: "power3" });
    const gY = gsap.quickTo(glow, "y", { duration: 1, ease: "power3" });
    const grX = gsap.quickTo(grid, "x", { duration: 1.2, ease: "power3" });

    // Layered parallax: title words move most, supporting text least
    const defs = [
      [$$(".hero__title .word")[0], 10],
      [$$(".hero__title .word")[1], 18],
      [$(".hero__role"), 6],
      [$(".hero__actions"), 8],
    ].filter(([el]) => el);
    const layers = defs.map(([el, d]) => ({
      x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
      d,
    }));

    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => { l.x(cx * l.d); l.y(cy * l.d); });
      gX(cx * 80); gY(cy * 80);
      grX(cx * 20);
    });
    hero.addEventListener("mouseleave", () => {
      layers.forEach((l) => { l.x(0); l.y(0); });
      gX(0); gY(0); grX(0);
    });
  }

  /* ----------------------------------------------------------
     5. MARQUEES (independent loop)
  ---------------------------------------------------------- */
  function initMarquees() {
    if (prefersReduced) return;
    document.querySelectorAll(".marquee__track, .quotes__marquee").forEach((track, i) => {
      const dir = i % 2 === 0 ? -1 : -1; // all scroll left
      const w = track.scrollWidth / 2;
      gsap.to(track, {
        x: dir * w,
        duration: track.classList.contains("quotes__marquee") ? 40 : 22,
        ease: "none",
        repeat: -1,
        modifiers: { x: (x) => (parseFloat(x) % w) + "px" },
      });
    });
  }

  /* ----------------------------------------------------------
     6. TABS (work) + PROCESS SWITCH
  ---------------------------------------------------------- */
  function wireTabs() {
    $("#workTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".work__tab");
      if (!btn) return;
      $$(".work__tab").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.cat);
    });

    $("#processSwitch").addEventListener("click", (e) => {
      const btn = e.target.closest(".process__tab");
      if (!btn) return;
      $$(".process__tab").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      paintProcess(btn.dataset.proc);
    });
  }

  /* ----------------------------------------------------------
     7. NAV
  ---------------------------------------------------------- */
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  function closeMenu() {
    burger.classList.remove("is-open");
    navLinks.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
  function wireNav() {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
  }

  /* ----------------------------------------------------------
     8. CURSOR + MAGNETIC
  ---------------------------------------------------------- */
  function initCursor() {
    if (isTouch) return;
    const cur = $("#cursor");
    const dot = $("#cursorDot");
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const cx = gsap.quickTo(cur, "x", { duration: 0.5, ease: "power3" });
    const cy = gsap.quickTo(cur, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });

    window.addEventListener("mousemove", (e) => {
      cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY);
      pos.x = e.clientX; pos.y = e.clientY;
    });

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest('[data-cursor="hover"]')) cur.classList.add("is-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest('[data-cursor="hover"]')) cur.classList.remove("is-hover");
    });
  }

  function initMagnetic() {
    if (isTouch) return;
    $$(".magnetic").forEach((el) => {
      const strength = 0.35;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        gsap.to(el, { x, y, duration: 0.5, ease: "power3.out" });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ----------------------------------------------------------
     9. CONTACT FORM
  ---------------------------------------------------------- */
  function wireForm() {
    const form = $("#contactForm");
    const note = $("#formNote");
    const label = $("#submitLabel");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const msg = form.message.value.trim();
      if (!name || !email || !msg) {
        note.style.color = "#ff8a6a";
        note.textContent = "Please fill in your name, email and message.";
        return;
      }
      label.textContent = "Sending…";
      setTimeout(() => {
        note.style.color = "var(--accent)";
        note.textContent = "Thanks " + name + " — your message is ready. Opening your email client…";
        const subject = encodeURIComponent("New project enquiry — " + name);
        const body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
        window.location.href = "mailto:hassanyusoofzai1981@gmail.com?subject=" + subject + "&body=" + body;
        label.textContent = "Send message";
        form.reset();
      }, 700);
    });
  }

  /* ----------------------------------------------------------
     10. INIT
  ---------------------------------------------------------- */
  function boot() {
    // Prevent native scroll restoration from fighting Locomotive's transform
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    $("#year").textContent = new Date().getFullYear();

    renderTabs();
    renderProjects("all");
    renderSkills();
    renderProcess();
    renderTestimonials();

    initSmoothScroll();
    initNavScroll();
    wireAnchors();
    wireTabs();
    wireNav();
    wireForm();
    initCursor();
    initMagnetic();

    initReveals();
    initHeroInteractive();
    initMarquees();

    runLoader();

    // Refresh once everything (images/fonts) settles
    window.addEventListener("load", refreshScroll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshScroll);
    setTimeout(refreshScroll, 1200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
