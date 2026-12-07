/* Shared helpers for the graphs: translation, dates, tooltip, re-render hooks, hero counters.
   Loaded after js/script.js, whose I18N dictionary and applyLang() it extends. */
(function () {
  "use strict";
  const VR = (window.VR = {});
  const root = document.documentElement;

  VR.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  VR.now = new Date();

  /* ---------- language ---------- */
  Object.keys(VIZ_I18N).forEach((l) => Object.assign(I18N[l], VIZ_I18N[l]));
  VR.lang = () => (I18N[root.lang.slice(0, 2)] ? root.lang.slice(0, 2) : "en");
  const decode = (() => { const el = document.createElement("textarea"); return (s) => { el.innerHTML = s; return el.value; }; })();
  /* Translated string (plain text), with {placeholders} filled in. */
  VR.t = (key, vars) => {
    let s = I18N[VR.lang()][key];
    if (s === undefined) s = I18N.en[key] !== undefined ? I18N.en[key] : key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split(`{${k}}`).join(vars[k]); });
    return s;
  };
  VR.tx = (key, vars) => decode(VR.t(key, vars)); // for SVG text, where entities are not parsed

  /* Titles of the roles come from the résumé's own dictionary, so they are already translated. */
  const ROLE_KEY = { pv: "xp-pv-t", cga: "xp-cga-t", ritz: "xp-ritz-t", engajer: "xp-eng-t", wcoc: "xp-wcoc-t", "pba-web": "xp-web-t", inter: "xp-inter-t", "pba-social": "xp-sm-t" };
  VR.roleKey = (id) => ROLE_KEY[id];
  VR.roleTitle = (d) => VR.tx(ROLE_KEY[d.id]);

  /* ---------- dates ---------- */
  VR.month = (s) => { const [y, m] = s.split("-").map(Number); return new Date(y, m - 1, 1); };
  VR.monthEnd = (s) => { const [y, m] = s.split("-").map(Number); return new Date(y, m, 1); }; // exclusive
  VR.start = (d) => VR.month(d.start);
  VR.end = (d) => (d.end ? VR.monthEnd(d.end) : VR.now);
  VR.fmtMonth = (date) => {
    const m = new Intl.DateTimeFormat(VR.lang() === "pt" ? "pt-BR" : VR.lang(), { month: "short" }).format(date).replace(".", "");
    return `${m.charAt(0).toUpperCase() + m.slice(1)} ${date.getFullYear()}`;
  };
  VR.dateRange = (d) => `${VR.fmtMonth(VR.start(d))} – ${d.end ? VR.fmtMonth(VR.month(d.end)) : VR.tx("c-present")}`;
  VR.months = (d) => d3.timeMonth.count(VR.start(d), d.end ? VR.monthEnd(d.end) : d3.timeMonth.ceil(VR.now));
  VR.duration = (d) => {
    const n = VR.months(d), y = Math.floor(n / 12), m = n % 12;
    return [y ? `${y} ${VR.tx(y > 1 ? "c-yrs" : "c-yr")}` : "", m ? `${m} ${VR.tx(m > 1 ? "c-mos" : "c-mo")}` : ""].filter(Boolean).join(" ");
  };

  VR.css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  VR.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  VR.debounce = (fn, ms = 160) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------- re-render hooks ----------
     Graphs register a render function; it runs now, and again when the language changes.
     "resize" and "theme" listeners are for graphs that depend on width or draw on canvas. */
  const renderers = [], onTheme = [], onWidth = [];
  VR.register = (fn) => { renderers.push(fn); fn(); };
  VR.onTheme = (fn) => onTheme.push(fn);
  VR.onResize = (fn) => onWidth.push(fn);
  new MutationObserver((muts) => {
    if (muts.some((m) => m.attributeName === "lang")) renderers.forEach((fn) => fn());
    if (muts.some((m) => m.attributeName === "data-theme")) onTheme.forEach((fn) => fn());
  }).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
  let w = innerWidth;
  addEventListener("resize", VR.debounce(() => { if (innerWidth !== w) { w = innerWidth; onWidth.forEach((fn) => fn()); } }));

  /* Run a callback the first time an element scrolls into view. */
  VR.onVisible = (el, cb) => {
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); cb(); } }, { threshold: 0.15 });
    io.observe(el);
  };

  /* ---------- tooltip ---------- */
  const tipEl = document.getElementById("tip");
  VR.tip = {
    show(html, ev) { tipEl.innerHTML = html; tipEl.hidden = false; this.move(ev); },
    move(ev) {
      let x, y;
      if (ev && (ev.clientX || ev.clientY)) { x = ev.clientX; y = ev.clientY; }
      else if (ev && ev.target && ev.target.getBoundingClientRect) { const r = ev.target.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
      else return;
      const tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
      let left = x + 14, top = y - th - 12;
      if (left + tw > innerWidth - 8) left = x - tw - 14;
      if (left < 8) left = 8;
      if (top < 8) top = y + 18;
      tipEl.style.left = left + "px";
      tipEl.style.top = top + "px";
    },
    hide() { tipEl.hidden = true; }
  };
  VR.tip.bind = (el, html) => {
    const get = typeof html === "function" ? html : () => html;
    el.addEventListener("pointerenter", (e) => VR.tip.show(get(), e));
    el.addEventListener("pointermove", (e) => VR.tip.move(e));
    el.addEventListener("pointerleave", () => VR.tip.hide());
    el.addEventListener("focus", (e) => VR.tip.show(get(), e));
    el.addEventListener("blur", () => VR.tip.hide());
  };
  addEventListener("scroll", () => VR.tip.hide(), { passive: true });

  /* Scroll to an element of the original page and flash it. */
  VR.jump = (el) => {
    if (!el) return;
    el.scrollIntoView({ behavior: VR.reduced ? "auto" : "smooth", block: "center" });
    el.classList.remove("xp-flash");
    void el.offsetWidth;
    el.classList.add("xp-flash");
  };

  /* ---------- hero counters ---------- */
  const stats = document.querySelectorAll("#heroStats [data-count]");
  if (!VR.reduced) {
    stats.forEach((el, i) => {
      const v = +el.dataset.count, dec = +el.dataset.dec, suffix = el.dataset.suffix || "";
      el.setAttribute("aria-label", el.textContent);
      d3.select(el).transition().delay(250 + i * 110).duration(1500).ease(d3.easeCubicOut)
        .tween("text", () => { const f = d3.interpolateNumber(0, v); return (t) => { el.textContent = f(t).toFixed(dec) + (t === 1 ? suffix : ""); }; });
    });
  }

  /* Translate the static text added to the page for the graphs. */
  applyLang(currentLang);
})();
