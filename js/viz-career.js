/* Experience — a Gantt timeline of every role with education and athletics as context,
   plus a "roles held at once" step chart on the same time axis.
   Selecting a bar jumps to that role's card in the original timeline below. */
(function () {
  "use strict";
  const R = window.RESUME, VR = window.VR;
  const roles = R.experience.slice().sort((a, b) => VR.start(a) - VR.start(b) || VR.end(a) - VR.end(b));
  const state = { range: "all", filter: null };
  const RANGES = { all: [new Date(2020, 0, 1), new Date(2027, 6, 1)], recent: [new Date(2025, 0, 1), new Date(2027, 6, 1)] };
  const LANES = [{ id: "Education", key: "lane-edu" }, { id: "NCAA D2 Tennis", key: "lane-ten" }];
  const TRACK_KEY = { bs: "tr-bs", ms: "tr-ms", tennis: "tr-tennis" };

  /* How many roles were active in each month. */
  const months = d3.timeMonth.range(d3.min(roles, VR.start), d3.timeMonth.ceil(VR.now));
  const load = months.map((m) => { const inMonth = roles.filter((d) => VR.start(d) <= m && m < VR.end(d));
    /* Dates are monthly. When one role ended and the next began in the same month ("follows"), count only the new one. */
    const active = inMonth.filter((d) => !inMonth.some((o) => o.follows === d.id && +VR.start(o) === +m)); return { m, n: active.length, active }; });
  const peak = load.reduce((a, b) => (b.n > a.n ? b : a));
  const cats = Object.keys(R.categories).filter((c) => roles.some((d) => d.category === c));

  const legend = document.getElementById("careerLegend");
  legend.addEventListener("click", (e) => {
    const b = e.target.closest(".viz-chip"); if (!b) return;
    state.filter = state.filter === b.dataset.cat ? null : b.dataset.cat;
    renderLegend();
    if (parts) parts.rowG.classed("dim", (d) => state.filter && d.category !== state.filter);
  });
  function renderLegend() {
    legend.classList.toggle("filtering", !!state.filter);
    legend.innerHTML = cats.map((c) => `
      <button type="button" class="viz-chip" data-cat="${c}" aria-pressed="${state.filter === c}">
        <span class="sw bg-${c}"></span>${VR.t("cat-" + c)}<span class="n">${roles.filter((d) => d.category === c).length}</span>
      </button>`).join("");
  }

  document.getElementById("rangeSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    state.range = b.dataset.range;
    e.currentTarget.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    update(true);
  });

  const cardOf = (d) => { const h = document.querySelector(`#experience [data-i18n="${VR.roleKey(d.id)}"]`); return h && (h.closest(".xp-role") || h.closest(".xp-item")); };

  const ganttHost = d3.select("#ganttChart"), loadHost = d3.select("#loadChart");
  let x, W, mL, compact, parts;

  function build() {
    ganttHost.selectAll("*").remove();
    loadHost.selectAll("*").remove();
    W = ganttHost.node().clientWidth;
    if (!W) return;
    compact = W < 620;
    mL = compact ? 4 : VR.lang() === "en" ? 226 : 318; /* PT and ES role titles are longer */
    const mR = 16, rowH = compact ? 50 : 40, barH = 18, laneH = 26, topH = 26;
    const rolesTop = topH + LANES.length * laneH + 14, H = rolesTop + roles.length * rowH + 6;
    x = d3.scaleTime().range([mL, W - mR]);

    /* roles at once */
    const LH = compact ? 126 : 110, lTop = compact ? 48 : 30, lBot = LH - 8;
    const y = d3.scaleLinear().domain([0, peak.n]).range([lBot, lTop]);
    const lsvg = loadHost.append("svg").attr("viewBox", `0 0 ${W} ${LH}`).attr("role", "img")
      .attr("aria-label", `${VR.tx("c-load")}. ${VR.tx("c-peak", { n: peak.n, m: VR.fmtMonth(peak.m) })}`);
    lsvg.append("clipPath").attr("id", "clipLoad").append("rect").attr("x", mL).attr("y", 0).attr("width", W - mL - mR).attr("height", LH);
    lsvg.append("text").attr("class", "load-title").attr("x", compact ? mL : mL - 14).attr("y", 12).attr("text-anchor", compact ? "start" : "end").text(VR.tx("c-load"));
    y.ticks(peak.n).filter(Number.isInteger).forEach((t) => {
      lsvg.append("line").attr("class", "gridline").attr("x1", mL).attr("x2", W - mR).attr("y1", y(t)).attr("y2", y(t));
      if (!compact) lsvg.append("text").attr("class", "row-sub").attr("x", mL - 14).attr("y", y(t) + 4).attr("text-anchor", "end").text(t);
    });
    const lclip = lsvg.append("g").attr("clip-path", "url(#clipLoad)");
    const area = lclip.append("path").attr("class", "load-area"), line = lclip.append("path").attr("class", "load-line");
    const peakG = lsvg.append("g");
    peakG.append("circle").attr("class", "load-dot").attr("r", 5);
    peakG.append("text").attr("class", "load-peak").attr("y", -10);
    const cross = lsvg.append("line").attr("class", "today-line").attr("y1", lTop - 6).attr("y2", lBot).attr("opacity", 0);
    lsvg.append("rect").attr("x", mL).attr("y", 0).attr("width", W - mL - mR).attr("height", LH).attr("fill", "transparent")
      .on("pointermove", (e) => {
        const [px] = d3.pointer(e), m = d3.timeMonth.floor(x.invert(px)), d = load.find((l) => +l.m === +m);
        if (!d) { cross.attr("opacity", 0); VR.tip.hide(); return; }
        cross.attr("opacity", 1).attr("x1", px).attr("x2", px);
        VR.tip.show(`<span class="t-meta">${VR.fmtMonth(d.m)}</span><strong>${VR.t("c-roles", { n: d.n })}</strong>${d.active.map((a) => VR.esc(VR.roleTitle(a))).join("<br>")}`, e);
      })
      .on("pointerleave", () => { cross.attr("opacity", 0); VR.tip.hide(); });

    /* gantt */
    const svg = ganttHost.append("svg").attr("viewBox", `0 0 ${W} ${H + 16}`).attr("role", "group").attr("aria-label", VR.tx("t-xp"));
    svg.append("clipPath").attr("id", "clipGantt").append("rect").attr("x", mL).attr("y", 0).attr("width", W - mL - mR).attr("height", H);
    const axisG = svg.append("g").attr("class", "axis").attr("transform", `translate(0,${topH - 4})`), gridG = svg.append("g");
    if (!compact) LANES.forEach((l, i) => svg.append("text").attr("class", "lane-label").attr("x", mL - 14).attr("y", topH + i * laneH + 18).attr("text-anchor", "end").text(VR.tx(l.key)));
    const laneY = (d) => topH + LANES.findIndex((l) => l.id === d.lane) * laneH + 5;
    const trackG = svg.append("g").attr("clip-path", "url(#clipGantt)").selectAll("g").data(R.tracks).join("g");
    trackG.append("rect").attr("class", (d) => "track" + (d.expected ? " expected" : "")).attr("height", 18).attr("rx", 5).attr("y", laneY);
    trackG.append("text").attr("class", "track-label").attr("y", (d) => laneY(d) + 13).text((d) => VR.tx(compact ? LANES.find((l) => l.id === d.lane).key : TRACK_KEY[d.id]));
    trackG.each(function (d) {
      VR.tip.bind(this, () => `<span class="t-meta">${VR.t(LANES.find((l) => l.id === d.lane).key)}</span><strong>${VR.t(TRACK_KEY[d.id])}</strong>${VR.fmtMonth(VR.start(d))} – ${d.end ? VR.fmtMonth(VR.month(d.end)) + (d.expected ? ` (${VR.t("c-expected")})` : "") : VR.t("c-present")}`);
    });
    svg.append("line").attr("class", "gridline").attr("x1", 0).attr("x2", W).attr("y1", rolesTop - 7).attr("y2", rolesTop - 7);

    const rowG = svg.append("g").selectAll("g").data(roles).join("g")
      .attr("class", "bar-g").attr("tabindex", 0).attr("role", "link")
      .attr("aria-label", (d) => `${VR.roleTitle(d)}, ${d.org}, ${VR.dateRange(d)}, ${VR.duration(d)}`)
      .attr("transform", (d, i) => `translate(0,${rolesTop + i * rowH})`)
      .classed("dim", (d) => state.filter && d.category !== state.filter);
    rowG.append("rect").attr("class", "rowbg").attr("x", 0).attr("width", W).attr("height", rowH - 4).attr("rx", 8);
    if (compact) rowG.append("text").attr("class", "row-label").attr("x", mL + 4).attr("y", 16).text((d) => VR.roleTitle(d));
    else {
      rowG.append("text").attr("class", "row-label").attr("x", mL - 14).attr("y", 16).attr("text-anchor", "end").text((d) => VR.roleTitle(d));
      rowG.append("text").attr("class", "row-sub").attr("x", mL - 14).attr("y", 30).attr("text-anchor", "end").text((d) => d.org);
    }
    const barY = compact ? 24 : (rowH - 4 - barH) / 2;
    const clipG = rowG.append("g").attr("clip-path", "url(#clipGantt)");
    clipG.append("rect").attr("class", (d) => `bar fill-${d.category}`).attr("y", barY).attr("height", barH).attr("rx", 6);
    clipG.filter((d) => !d.end).append("circle").attr("class", "now-dot").attr("r", 5).attr("cy", barY + barH / 2);
    rowG.append("text").attr("class", "row-sub dur").attr("y", barY + 13).text((d) => VR.duration(d));
    rowG.append("text").attr("class", "row-sub off").attr("y", barY + 13).attr("x", mL + 6);

    rowG.on("click", (e, d) => VR.jump(cardOf(d)))
      .on("keydown", (e, d) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); VR.jump(cardOf(d)); } })
      .each(function (d) {
        VR.tip.bind(this, () => `<span class="t-meta">${VR.dateRange(d)} · ${VR.duration(d)}</span><strong>${VR.esc(VR.roleTitle(d))}</strong>${VR.esc(d.org)}<br>${VR.esc(R.locations[d.location].name)}${R.locations[d.location].remote ? ` (${VR.t("j-remote")})` : ""}`);
      });

    const today = svg.append("g").attr("aria-hidden", "true");
    today.append("line").attr("class", "today-line").attr("y1", topH - 2).attr("y2", H);
    today.append("text").attr("class", "today-label").attr("y", H + 12).attr("text-anchor", "middle").text(VR.tx("c-today"));

    parts = { axisG, gridG, trackG, rowG, today, area, line, peakG, y, H, topH, lBot };
    update(false);
  }

  function update(animate) {
    if (!parts) return;
    x.domain(RANGES[state.range]);
    const t = (sel) => (animate && !VR.reduced ? sel.transition().duration(900).ease(d3.easeCubicInOut) : sel);
    const { axisG, gridG, trackG, rowG, today, area, line, peakG, y, H, topH, lBot } = parts;
    const span = (d) => [x(VR.start(d)), x(d.end ? VR.monthEnd(d.end) : VR.now)];
    const x0 = x.range()[0], x1 = x.range()[1];
    const mon = (d) => new Intl.DateTimeFormat(VR.lang() === "pt" ? "pt-BR" : VR.lang(), { month: "short" }).format(d).replace(".", "");

    const every = state.range === "all" ? d3.timeYear.every(1) : d3.timeMonth.every(compact ? 6 : 3);
    const fmt = (d) => (state.range === "all" || d.getMonth() === 0 ? d.getFullYear() : mon(d));
    t(axisG).call(d3.axisTop(x).ticks(every).tickFormat(fmt).tickSize(0).tickPadding(6)).call((g) => g.select(".domain").remove());
    gridG.selectAll("line").data(x.ticks(every), (d) => +d).join(
      (en) => en.append("line").attr("class", "gridline").attr("y1", topH).attr("y2", H).attr("x1", (d) => x(d)).attr("x2", (d) => x(d)),
      (up) => up.call((s) => t(s).attr("x1", (d) => x(d)).attr("x2", (d) => x(d))),
      (ex) => ex.remove());

    t(trackG.select("rect")).attr("x", (d) => span(d)[0]).attr("width", (d) => Math.max(2, span(d)[1] - span(d)[0]));
    trackG.select("text").each(function (d) {
      const left = Math.max(span(d)[0], x0) + 8;
      const len = this.getComputedTextLength(), inside = span(d)[1] - left > len + 6;
      /* On phones a label that cannot fit in its bar sits just left of it instead of vanishing. */
      const outside = !inside && compact && !d.expected && span(d)[0] - x0 > len + 10;
      d3.select(this).attr("text-anchor", outside ? "end" : "start").attr("x", outside ? span(d)[0] - 6 : left).attr("opacity", inside || outside ? 1 : 0);
    });

    t(rowG.select(".bar")).attr("x", (d) => span(d)[0]).attr("width", (d) => Math.max(6, span(d)[1] - span(d)[0]));
    t(rowG.select(".now-dot")).attr("cx", (d) => span(d)[1]);
    t(rowG.select(".dur")).attr("x", (d) => span(d)[1] + 10).attr("opacity", (d) => (span(d)[1] > x0 && span(d)[1] + 70 < x1 ? 1 : 0));
    /* Roles that ended before the visible range, or began before it, say so instead of vanishing. */
    rowG.select(".off")
      .text((d) => (span(d)[1] <= x0 ? `← ${VR.dateRange(d)}` : span(d)[0] < x0 - 1 ? `← ${VR.tx("c-since", { m: VR.fmtMonth(VR.start(d)) })}` : ""))
      .classed("inbar", (d) => span(d)[1] > x0);

    t(today).attr("transform", `translate(${x(VR.now)},0)`);

    const pts = load.concat([{ m: d3.timeMonth.ceil(VR.now), n: load[load.length - 1].n }]);
    t(area).attr("d", d3.area().curve(d3.curveStepAfter).x((d) => x(d.m)).y0(lBot).y1((d) => y(d.n))(pts));
    t(line).attr("d", d3.line().curve(d3.curveStepAfter).x((d) => x(d.m)).y((d) => y(d.n))(pts));
    const px = (x(peak.m) + x(d3.timeMonth.offset(peak.m, 1))) / 2;
    t(peakG).attr("transform", `translate(${px},${y(peak.n)})`);
    peakG.select("text").attr("text-anchor", px > W * 0.6 ? "end" : "middle").attr("x", px > W * 0.6 ? 8 : 0)
      .text(VR.tx("c-peak", { n: peak.n, m: VR.fmtMonth(peak.m) }));
  }

  function render() {
    document.getElementById("careerLede").innerHTML = VR.t("c-lede", {
      y: VR.start(roles[0]).getFullYear(), n: roles.length, o: new Set(roles.map((d) => d.org)).size,
      m: VR.fmtMonth(peak.m), p: peak.n, g: roles.filter((d) => !d.end).length
    });
    renderLegend();
    build();
  }
  VR.register(render);
  VR.onResize(build);
  /* The card starts hidden by the page's reveal animation; make sure it is measured once visible. */
  VR.onVisible(document.getElementById("careerViz"), () => { if (!W) build(); });
})();
