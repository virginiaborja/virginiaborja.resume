/* Courses — a unit chart: one square per course, one column per term, coloured by
   discipline, with a diamond for each honor earned that term.
   Selecting a column opens that semester in the original course list below. */
(function () {
  "use strict";
  const R = window.RESUME, VR = window.VR, E = R.education;
  const order = Object.keys(E.disciplines);
  const disciplineOf = (code) => order.find((k) => E.disciplines[k].prefixes.includes(code.split(" ")[0])) || "core";
  const statusOf = (t) => (new Date(t.end) < VR.now ? "completed" : new Date(t.start) <= VR.now ? "current" : "planned");

  const count = { bs: 0, ms: 0 };
  const terms = E.terms.map((t) => {
    const idx = count[t.degree]++;
    return {
      ...t, status: statusOf(t), idx, nameKey: (t.degree === "bs" ? "sem" : "gsem") + (idx + 1) + "-n",
      courses: t.courses.map(([code, title]) => ({ code, title, disc: disciplineOf(code) })).sort((a, b) => order.indexOf(a.disc) - order.indexOf(b.disc)),
      honors: R.awards.filter((a) => a.term === t.id)
    };
  });
  const all = terms.flatMap((t) => t.courses);
  const regular = terms.filter((t) => t.degree === "bs" && !/Summer/.test(t.name));
  const listed = regular.filter((t) => t.honors.some((h) => h.kind === "list")).length;
  let filter = null;

  const grid = document.getElementById("courseGrid"), legend = document.getElementById("acadLegend"), mix = document.getElementById("mixBar");

  function applyFilter() {
    legend.classList.toggle("filtering", !!filter);
    legend.querySelectorAll(".viz-chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.k === filter));
    document.querySelectorAll("#courseGrid .course, #mixBar .mix-bar i").forEach((el) => el.classList.toggle("dim", !!filter && el.dataset.k !== filter));
  }
  legend.addEventListener("click", (e) => { const b = e.target.closest(".viz-chip"); if (!b) return; filter = filter === b.dataset.k ? null : b.dataset.k; applyFilter(); });

  /* Open the matching semester in the page's own Undergraduate / Graduate tabs. */
  function openTerm(t) {
    const tab = t.degree === "bs" ? "undergrad" : "grad";
    const btn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
    if (btn) btn.click();
    const det = document.querySelectorAll(`#${tab} details.semester`)[t.idx];
    if (det) { det.open = true; VR.jump(det); }
  }
  grid.addEventListener("click", (e) => { const el = e.target.closest(".term"); if (el) openTerm(terms.find((t) => t.id === el.dataset.term)); });

  function render() {
    const t = VR.t;
    document.getElementById("acadLede").innerHTML = t("a-lede", { n: all.length, t: terms.length, r: listed });
    legend.innerHTML = order.map((k) => `
      <button type="button" class="viz-chip" data-k="${k}" aria-pressed="false"><span class="sw bg-${k === "cs" ? "software" : k === "stem" ? "web" : k === "humanities" ? "sport" : k === "core" ? "neutral" : "business"}"></span>${t("d-" + k)}<span class="n">${all.filter((c) => c.disc === k).length}</span></button>`).join("");
    document.getElementById("statusKey").innerHTML =
      `<span class="viz-key"><i class="sq sq-done"></i>${t("st-completed")}</span><span class="viz-key"><i class="sq sq-now"></i>${t("st-current")}</span><span class="viz-key"><i class="sq sq-plan"></i>${t("st-planned")}</span>`;

    const bs = terms.filter((x) => x.degree === "bs"), ms = terms.filter((x) => x.degree === "ms");
    const sum = (arr) => arr.reduce((s, x) => s + x.courses.length, 0);
    document.getElementById("gridHeads").innerHTML = `<span class="h-bs">${t("a-bs", { n: sum(bs) })}</span><span class="h-ms">${t("a-ms", { n: sum(ms) })}</span>`;

    const col = (x) => `
      <div class="term" data-term="${x.id}">
        <span class="term-count" aria-hidden="true">${x.courses.length}</span>
        <div class="stack">${x.courses.map((c) => `
          <button type="button" class="course k-${c.disc} ${x.status}" data-k="${c.disc}"
            aria-label="${VR.esc(c.code)} ${VR.esc(c.title)}, ${t("d-" + c.disc)}, ${t(x.nameKey)}, ${t("st-" + x.status)}"
            data-tip="${VR.esc(`<span class="t-meta">${c.code} · ${t(x.nameKey)}</span><strong>${VR.esc(c.title)}</strong>${t("d-" + c.disc)} · ${t("st-" + x.status)}`)}"></button>`).join("")}
        </div>
        <button type="button" class="term-name" aria-label="${t(x.nameKey)}: ${x.courses.length}, ${t("st-" + x.status)}">${x.short}</button>
        <div class="term-honor" aria-hidden="true">${x.honors.map(() => "<i></i>").join("")}</div>
      </div>`;
    grid.innerHTML = bs.map(col).join("") + `<div class="term-gap" aria-hidden="true"></div>` + ms.map(col).join("");
    grid.querySelectorAll(".course").forEach((el) => VR.tip.bind(el, () => el.dataset.tip));
    grid.querySelectorAll(".term-honor").forEach((el) => {
      const x = terms.find((y) => y.id === el.parentNode.dataset.term);
      if (x.honors.length) VR.tip.bind(el, `<span class="t-meta">${t(x.nameKey)}</span>${x.honors.map((h) => `<strong>${VR.esc(h.title)}</strong>`).join("")}`);
    });

    const counts = order.map((k) => ({ k, n: all.filter((c) => c.disc === k).length }));
    const cls = { cs: "software", business: "business", stem: "web", humanities: "sport", core: "neutral" };
    mix.innerHTML = `
      <p class="mix-title">${t("a-mix")}</p>
      <div class="mix-bar" role="img" aria-label="${counts.map((c) => `${t("d-" + c.k)} ${c.n}`).join(", ")}">${counts.map((c) => `<i class="bg-${cls[c.k]}" data-k="${c.k}" style="flex:${c.n}"></i>`).join("")}</div>`;
    mix.querySelectorAll(".mix-bar i").forEach((el) => {
      const c = counts.find((y) => y.k === el.dataset.k);
      VR.tip.bind(el, () => `<strong>${VR.t("d-" + c.k)}</strong>${VR.t("a-of", { c: c.n, n: all.length })} (${Math.round((c.n / all.length) * 100)}%)`);
    });
    applyFilter();
  }
  VR.register(render);
})();
