  // ---- v2: łuk, droga do zawodu, karuzela, przycisk na dole, wejścia ----
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NS = "http://www.w3.org/2000/svg";

  // Łuk 16 kuleczek szczęki ze słońcem (ta sama geometria co na kursnaldek.pl i w znaku Zenit).
  function buildArch(svg) {
    const A = 150, B = 225, cx = 200, cy = 262, n = 2.1, w = [8.5, 6.5, 7.5, 7, 6.5, 10, 9, 8.5];
    const R = [...w.slice().reverse(), ...w].map((x) => x * 1.25);
    const pt = (t) => { const c = Math.cos(t), s = Math.sin(t); return [cx + A * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), cy - B * Math.pow(Math.abs(s), 2 / n)]; };
    const N = 1200, P = [], L = [0];
    for (let k = 0; k <= N; k++) { P.push(pt(Math.PI - (Math.PI * k) / N)); if (k) { const [a, b] = P[k - 1], [c, d] = P[k]; L.push(L[k - 1] + Math.hypot(c - a, d - b)); } }
    const gap = (L[N] - R.reduce((a, b) => a + 2 * b, 0)) / 15;
    const at = (len) => { let k = L.findIndex((v) => v >= len); if (k < 0) k = N; return P[k]; };
    let pos = 0;
    R.forEach((r) => { pos += r; const [x, y] = at(pos); pos += r + gap;
      const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); c.setAttribute("r", r.toFixed(1)); c.setAttribute("class", "t"); svg.appendChild(c); });
    const sun = document.createElementNS(NS, "circle"); sun.setAttribute("cx", cx); sun.setAttribute("cy", cy - B - 30); sun.setAttribute("r", 15); sun.setAttribute("class", "sun"); svg.appendChild(sun);
  }
  // Kuleczki wypełniają się od lewego trzonowca do prawego, potem wschodzi słońce.
  function fillArch(svg) {
    const teeth = $$(".t", svg);
    if (reduce) { teeth.forEach((t) => t.classList.add("f")); svg.classList.add("full"); return; }
    teeth.forEach((t, i) => setTimeout(() => t.classList.add("f"), 220 + i * 70));
    setTimeout(() => svg.classList.add("full"), 220 + teeth.length * 70 + 150);
  }
  const arches = $$("[data-arch]");
  arches.forEach(buildArch);

  // Wejścia sekcji i łuki: raz, kiedy element wjedzie w ekran.
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    if (e.target.matches("[data-arch]")) fillArch(e.target); else e.target.classList.add("in");
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  $$(".rise").forEach((el) => io.observe(el));
  arches.filter((a) => a.getClientRects().length).forEach((a) => io.observe(a));

  // Droga do zawodu: linia rośnie z przewijaniem, kropki zapalają się po kolei, ostatnia (PWZ) bursztynem.
  const route = document.querySelector("[data-route]");
  if (route) {
    const steps = $$("li", route);
    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight, r = route.getBoundingClientRect();
      const wide = matchMedia("(min-width: 960px)").matches;
      let p;
      if (reduce) p = 1;
      else if (wide) p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45)));
      else p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
      route.style.setProperty("--p", `${(p * 100).toFixed(1)}%`);
      steps.forEach((li, i) => li.classList.toggle("on", p >= (wide ? (i + 0.5) / steps.length : i / Math.max(1, steps.length - 1) - 0.02)));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    frame();
  }

  // Karuzela narzędzi na telefonie: kropki śledzą przewijanie.
  const slider = document.querySelector("[data-slider]");
  if (slider) {
    const dots = $$(".dots i", slider.parentElement);
    const slides = $$(".slide", slider);
    const sync = () => {
      const left = slider.getBoundingClientRect().left;
      let best = 0, dist = Infinity;
      slides.forEach((s, i) => { const d = Math.abs(s.getBoundingClientRect().left - left - 20); if (d < dist) { dist = d; best = i; } });
      dots.forEach((d, i) => d.classList.toggle("on", i === best));
    };
    slider.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
  }

  // Przycisk „Załóż konto” na dole ekranu: po minięciu przycisków w hero, znika przy formularzu i na końcu.
  const sticky = document.getElementById("stickyCta");
  const heroCta = document.getElementById("heroCta");
  if (sticky && heroCta) {
    const state = { hero: true, hide: false };
    const apply = () => {
      const on = !state.hero && !state.hide;
      sticky.classList.toggle("on", on);
      sticky.setAttribute("aria-hidden", on ? "false" : "true");
      const a = sticky.querySelector("a"); if (a) a.tabIndex = on ? 0 : -1;
    };
    new IntersectionObserver(([e]) => { state.hero = e.isIntersecting || e.boundingClientRect.top > 0; apply(); }).observe(heroCta);
    const hiders = ["kontakt", "koniec"].map((id) => document.getElementById(id)).filter(Boolean);
    const seen = new Set();
    new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); state.hide = seen.size > 0; apply(); }, { threshold: 0.05 })
      .observe(hiders[0]);
    hiders.slice(1).forEach((h) => { const o = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); state.hide = seen.size > 0; apply(); }, { threshold: 0.05 }); o.observe(h); });
  }
