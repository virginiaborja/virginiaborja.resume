/* Impact — measured outcomes, each with one headline number and a small to-scale visual. */
(function () {
  "use strict";
  const R = window.RESUME, VR = window.VR, I = R.impact, t = VR.t;
  const bento = document.getElementById("bento");
  const n = (v) => v.toLocaleString(VR.lang() === "pt" ? "pt-BR" : VR.lang());
  const dots = (count, cls, extra = "") => `<div class="dots ${extra}" aria-hidden="true">${`<i class="${cls}"></i>`.repeat(count)}</div>`;
  const tile = (cls, cat, ctx, body) => `<article class="card tile ${cls}"><p class="ctx"><i class="bg-${cat}"></i>${ctx}</p>${body}</article>`;
  let seen = false;

  function render() {
    const P = I.pbaPages, S = I.seo, T = I.tennisDb, K = I.codeathon, D = I.degree, Wr = I.writing;
    const maxC = d3.max(P.collections, (c) => c.count);

    bento.innerHTML =
      tile("w4", "web", t("i-pages-ctx"), `
        <p class="big">300<small>+</small></p>
        <h3>${t("i-pages-h")}</h3>
        <p>${t("i-pages-p", { n: P.total })}</p>
        <div class="tile-cta"><a class="btn-gh" href="https://virginiaborja.github.io/webdeveloper/" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-external"/></svg><span>${t("i-pages-btn")}</span></a></div>
        <div class="pages-layout">
          <div class="waffle" id="waffle" role="img" aria-label="${P.total}">${P.collections.map((c, ci) => `<i data-c="${ci}"></i>`.repeat(c.count)).join("")}</div>
          <div class="hbars" id="pageBars">${P.collections.map((c, ci) => `
            <button type="button" class="hbar" data-c="${ci}">
              <span class="lbl">${t("col-" + ci)}</span>
              <span class="trk"><i data-w="${(c.count / maxC) * 100}"></i></span><span class="val">${c.count}</span>
            </button>`).join("")}</div>
        </div>`) +
      tile("", "web", t("i-seo-ctx"), `
        <p class="big">+${S.groups[0].sessions}<small>%</small></p>
        <h3>${t("i-seo-h")}</h3>
        <div class="viz grow">
          <div class="vbars" role="img" aria-label="${n(S.before)} → ${n(S.after)}">
            <div class="vbar"><b>${n(S.before)}</b><i data-h="${(S.before / S.after) * 100}"></i><span>${t("i-prev")}</span></div>
            <div class="vbar after"><b>${n(S.after)}</b><i data-h="100"></i><span>${t("i-cur")}</span></div>
          </div>
          <table class="mini-table">
            <thead><tr><th scope="col">${t("i-th-p")}</th><th scope="col">${t("i-th-s")}</th><th scope="col">${t("i-th-v")}</th></tr></thead>
            <tbody>${S.groups.map((g, i) => `<tr><td>${t("i-g-" + i)}</td><td>+${g.sessions}%</td><td>+${g.views}%</td></tr>`).join("")}</tbody>
          </table>
          <p class="caveat">${t("i-seo-cav")}</p>
        </div>`) +
      tile("", "business", t("i-prop-ctx"), `
        <p class="big">+${I.properties.occupancyGain}<small>%</small></p>
        <h3>${t("i-prop-h")}</h3><p>${t("i-prop-p")}</p>
        <div class="viz">${dots(I.properties.count, "bg-business")}<p class="viz-cap">${t("i-prop-cap", { n: I.properties.count })}</p></div>`) +
      tile("", "software", t("i-db-ctx"), `
        <p class="big">${n(T.rows)}</p>
        <h3>${t("i-db-h")}</h3><p>${t("i-db-p")}</p>
        <div class="viz"><div class="stat-chips">
          <span><b>${T.tables}</b>${t("i-tables")}</span><span><b>${T.relationships}</b>${t("i-rels")}</span><span><b>${T.queries}</b>${t("i-queries")}</span><span><b>${T.platforms}</b>${t("i-platforms")}: ${T.platformNames.join(", ")}</span>
        </div></div>`) +
      tile("", "web", t("i-code-ctx"), `
        <p class="big">${K.users}<small>+</small></p>
        <h3>${t("i-code-h")}</h3>
        <div class="viz">
          ${dots(K.team, "bg-software")}<p class="viz-cap">${t("i-code-team", { n: K.team })}</p>
          <div style="height:10px"></div>
          ${dots(K.users, "bg-web", "sm")}<p class="viz-cap">${t("i-code-users", { n: K.users })}</p>
        </div>`) +
      tile("w3", "software", t("i-deg-ctx"), `
        <p class="big">${D.years}<small> ${t("i-years")}</small></p>
        <h3>${t("i-deg-h")}</h3><p>${t("i-deg-p")}</p>
        <div class="viz">
          <div class="yearbar" role="img" aria-label="${D.years} / ${D.typical}">${d3.range(D.typical).map((i) => `<i class="${i < D.years ? "" : "off"}">${i < D.years ? t("i-year", { n: i + 1 }) : t("i-notneeded")}</i>`).join("")}</div>
          <p class="viz-cap">${t("i-deg-cap")}</p>
        </div>`) +
      tile("w3", "business", t("i-wr-ctx"), `
        <p class="big">${Wr.articles}<small> + </small>${Wr.sites}</p>
        <h3>${t("i-wr-h")}</h3><p>${t("i-wr-p")}</p>
        <div class="viz"><div style="display:flex;gap:28px;flex-wrap:wrap">
          <div>${dots(Wr.articles, "bg-business")}<p class="viz-cap">${Wr.articles} ${t("i-articles")}</p></div>
          <div>${dots(Wr.sites, "bg-web")}<p class="viz-cap">${Wr.sites} ${t("i-sites")}</p></div>
        </div></div>`);

    if (seen) grow();

    /* waffle <-> bars */
    const waffle = document.getElementById("waffle"), bars = document.getElementById("pageBars");
    const focus = (ci) => {
      waffle.classList.toggle("focus", ci !== null);
      waffle.querySelectorAll("i").forEach((el) => el.classList.toggle("hl", el.dataset.c === String(ci)));
      bars.querySelectorAll(".hbar").forEach((b) => b.classList.toggle("hl", b.dataset.c === String(ci)));
    };
    bars.querySelectorAll(".hbar").forEach((b) => {
      b.addEventListener("pointerenter", () => focus(+b.dataset.c));
      b.addEventListener("focus", () => focus(+b.dataset.c));
      b.addEventListener("pointerleave", () => focus(null));
      b.addEventListener("blur", () => focus(null));
    });
    waffle.addEventListener("pointermove", (e) => {
      const c = e.target.dataset && e.target.dataset.c;
      if (c === undefined) return;
      focus(+c);
      VR.tip.show(`<strong>${t("col-" + c)}</strong>${t("i-pages-of", { c: P.collections[+c].count, n: P.total })}`, e);
    });
    waffle.addEventListener("pointerleave", () => { focus(null); VR.tip.hide(); });
  }

  /* Bars grow from zero the first time the section is seen. */
  function grow() {
    bento.querySelectorAll("[data-w]").forEach((el) => { el.style.width = el.dataset.w + "%"; });
    bento.querySelectorAll("[data-h]").forEach((el) => { el.style.height = el.dataset.h + "%"; });
  }
  VR.register(render);
  VR.onVisible(bento, () => { seen = true; requestAnimationFrame(grow); });
})();
