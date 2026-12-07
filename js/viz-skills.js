/* Skills — a radial network (rows of marks on phones). Outer ring: every skill on the résumé, grouped as the
   résumé groups them. Inner ring: the roles, projects and courses that used them.
   A skill's dot size = the number of those links. Nothing is self-rated. */
(function () {
  "use strict";
  const R = window.RESUME, VR = window.VR;
  const host = document.getElementById("skillNet"), caption = document.getElementById("skillCaption");
  /* Group and skill names that the résumé already translates. */
  const GROUP_KEY = { "Languages": "sk-lang", "Frameworks & Libraries": "sk-fw", "AI & Data": "sk-ai", "Cloud & DevOps": "sk-cloud", "Databases": "sk-db", "Web & Graphics": "sk-web" };
  const SKILL_KEY = { "REST APIs": "sk-rest", "Generative AI / LLMs": "sk-genai", "Data Visualization": "sk-dataviz" };
  const skillName = (s) => (SKILL_KEY[s.name] ? VR.tx(SKILL_KEY[s.name]) : s.name);

  /* ----- graph ----- */
  const skills = R.skills.flatMap((g) => g.items.map((name) => ({ id: "s:" + name, name, group: g.group, type: "skill", links: [] })));
  const byName = new Map(skills.map((s) => [s.name, s]));
  const sources = [
    ...R.experience.filter((d) => d.skills).map((d) => ({ id: d.id, type: "role", role: d, skills: d.skills })),
    ...R.projects.filter((d) => d.skills.length).map((d) => ({ id: d.id, type: "project", title: d.title, skills: d.skills })),
    ...R.skillCourses.map((d) => ({ id: d.id, type: "course", title: `${d.title} (${d.code})`, skills: d.skills }))
  ].map((s) => ({ ...s, links: [] }));
  const title = (n) => (n.type === "skill" ? skillName(n) : n.type === "role" ? VR.roleTitle(n.role) : n.title);
  const links = [];
  sources.forEach((src) => src.skills.forEach((nm) => {
    const sk = byName.get(nm); if (!sk) return;
    const l = { source: src, skill: sk }; links.push(l); src.links.push(l); sk.links.push(l);
  }));
  let pinned = null, nodeSel, linkSel, cN, cL, cT;

  /* ----- layout (fixed; independent of language) ----- */
  const S = 780, C = S / 2, RK = 212, RS = 96, GAP = 0.09;
  const unit = (Math.PI * 2 - GAP * R.skills.length) / skills.length;
  let a = -Math.PI / 2 + GAP / 2;
  const groups = R.skills.map((g) => {
    const start = a;
    g.items.forEach((name, i) => { byName.get(name).angle = a + unit * (i + 0.5); });
    a += unit * g.items.length;
    const out = { name: g.group, start, end: a }; a += GAP; return out;
  });
  sources.forEach((s) => { s.want = Math.atan2(d3.mean(s.links, (l) => Math.sin(l.skill.angle)), d3.mean(s.links, (l) => Math.cos(l.skill.angle))); });
  sources.sort((p, q) => p.want - q.want);
  const step = (Math.PI * 2) / sources.length;
  const shift = Math.atan2(d3.mean(sources, (s, i) => Math.sin(s.want - (i * step - Math.PI))), d3.mean(sources, (s, i) => Math.cos(s.want - (i * step - Math.PI))));
  sources.forEach((s, i) => { s.angle = i * step - Math.PI + shift; });
  const pt = (ang, r) => [C + Math.cos(ang) * r, C + Math.sin(ang) * r];
  const rSkill = (d) => (d.links.length ? 4 + 2.3 * d.links.length : 3.5);

  /* Phones: the ring cannot hold 38 readable labels, so the same links are drawn as rows.
     One row per skill, one mark per role, project or course that used it. */
  const narrow = window.matchMedia("(max-width: 720px)");
  const ORDER = { role: 0, project: 1, course: 2 };
  function renderRows() {
    document.getElementById("skillKey").innerHTML = ["role", "project", "course"].map((k) => `<span class="viz-key"><i class="k k-${k}"></i>${VR.t("k-" + k)}</span>`).join("");
    caption.innerHTML = "";
    host.classList.add("rows");
    host.innerHTML = R.skills.map((g) => `
      <div class="sk-group">
        <h3>${VR.t(GROUP_KEY[g.group])}</h3>
        ${g.items.map((name) => {
          const sk = byName.get(name), ls = sk.links.slice().sort((p, q) => ORDER[p.source.type] - ORDER[q.source.type]);
          return `
          <button type="button" class="sk-row" data-skill="${VR.esc(name)}" aria-expanded="false">
            <span class="sk-name">${VR.esc(skillName(sk))}</span>
            <span class="sk-marks" aria-hidden="true">${ls.map((l) => `<i class="k k-${l.source.type}"></i>`).join("")}</span>
            <span class="sk-n">${ls.length}</span>
          </button>
          <ul class="sk-detail" hidden>${ls.map((l) => `<li><i class="k k-${l.source.type}"></i><span>${VR.esc(title(l.source))}</span></li>`).join("")}</ul>`;
        }).join("")}
      </div>`).join("");
    host.querySelectorAll(".sk-row").forEach((row) => row.addEventListener("click", () => {
      const open = row.getAttribute("aria-expanded") === "true";
      host.querySelectorAll(".sk-row[aria-expanded=true]").forEach((r) => { r.setAttribute("aria-expanded", "false"); r.nextElementSibling.hidden = true; });
      if (!open) { row.setAttribute("aria-expanded", "true"); row.nextElementSibling.hidden = false; }
    }));
  }

  function render() {
    const lede = document.querySelector("#skillViz .viz-lede");
    if (lede) lede.innerHTML = VR.t(narrow.matches ? "k-lede-m" : "k-lede");
    if (narrow.matches) return renderRows();
    host.classList.remove("rows");
    document.getElementById("skillKey").innerHTML = ["skill", "role", "project", "course"].map((k) => `<span class="viz-key"><i class="k k-${k}"></i>${VR.t("k-" + k)}</span>`).join("");
    d3.select(host).selectAll("*").remove();
    const svg = d3.select(host).append("svg").attr("viewBox", `0 0 ${S} ${S}`).attr("role", "group").attr("aria-label", VR.tx("t-skills"));
    svg.on("click", (e) => { if (e.target === svg.node()) pin(null); });
    const defs = svg.append("defs"), gG = svg.append("g").attr("aria-hidden", "true");
    groups.forEach((g, i) => {
      const r = RK + 132, flip = Math.sin((g.start + g.end) / 2) > 0;
      const [x0, y0] = pt(flip ? g.end : g.start, r), [x1, y1] = pt(flip ? g.start : g.end, r);
      const d = `M${x0},${y0} A${r},${r} 0 0 ${flip ? 0 : 1} ${x1},${y1}`;
      gG.append("path").attr("class", "group-arc").attr("d", d);
      defs.append("path").attr("id", "garc" + i).attr("d", d);
      gG.append("text").attr("class", "group-label").attr("dy", flip ? 16 : -8)
        .append("textPath").attr("href", "#garc" + i).attr("startOffset", "50%").attr("text-anchor", "middle").text(VR.tx(GROUP_KEY[g.name]));
    });

    linkSel = svg.append("g").selectAll("path").data(links).join("path").attr("class", "link").attr("d", (l) => {
      const [x0, y0] = pt(l.source.angle, RS + 9), [c0x, c0y] = pt(l.source.angle, RS + 62);
      const [c1x, c1y] = pt(l.skill.angle, RK - 78), [x1, y1] = pt(l.skill.angle, RK - rSkill(l.skill));
      return `M${x0},${y0} C${c0x},${c0y} ${c1x},${c1y} ${x1},${y1}`;
    });

    nodeSel = svg.append("g").selectAll("g").data([...skills, ...sources]).join("g")
      .attr("class", (d) => "node " + (d.type === "skill" ? "sk" + (d.links.length ? "" : " empty") : "src"))
      .attr("tabindex", 0).attr("role", "button")
      .attr("aria-label", (d) => `${VR.tx("k-" + d.type)}: ${title(d)}, ${d.links.length}`)
      .attr("transform", (d) => `translate(${pt(d.angle, d.type === "skill" ? RK : RS)})`);
    nodeSel.append("circle").attr("r", 15).attr("fill", "transparent");
    nodeSel.filter((d) => d.type === "skill").each(function (d) {
      const g = d3.select(this), deg = (d.angle * 180) / Math.PI, left = Math.cos(d.angle) < 0;
      g.append("circle").attr("class", "mark").attr("r", rSkill(d));
      g.append("text").attr("dy", "0.35em").attr("transform", `rotate(${left ? deg + 180 : deg}) translate(${left ? -22 : 22},0)`)
        .attr("text-anchor", left ? "end" : "start").text(skillName(d));
    });
    nodeSel.filter((d) => d.type === "role").append("rect").attr("class", "mark fill-software").attr("x", -7).attr("y", -7).attr("width", 14).attr("height", 14).attr("rx", 3);
    nodeSel.filter((d) => d.type === "project").append("rect").attr("class", "mark fill-web").attr("x", -6.5).attr("y", -6.5).attr("width", 13).attr("height", 13).attr("rx", 2).attr("transform", "rotate(45)");
    nodeSel.filter((d) => d.type === "course").append("path").attr("class", "mark fill-business").attr("d", "M0,-8 L8,6 L-8,6 Z");

    const center = svg.append("g").attr("text-anchor", "middle").attr("aria-hidden", "true").attr("pointer-events", "none");
    cT = center.append("text").attr("class", "center-t").attr("x", C).attr("y", C - 38);
    cN = center.append("text").attr("class", "center-n").attr("x", C).attr("y", C + 8);
    cL = center.append("text").attr("class", "center-l").attr("x", C).attr("y", C + 28);

    nodeSel.on("pointerenter", (e, d) => highlight(d))
      .on("pointerleave", () => highlight(pinned))
      .on("focus", (e, d) => highlight(d))
      .on("blur", () => highlight(pinned))
      .on("click", (e, d) => { e.stopPropagation(); pin(pinned === d ? null : d); })
      .on("keydown", (e, d) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pin(pinned === d ? null : d); } });
    highlight(pinned);
  }

  function highlight(n) {
    const set = n ? new Set([n.id, ...n.links.map((l) => (n.type === "skill" ? l.source.id : l.skill.id))]) : null;
    nodeSel.classed("on", (d) => !!set && set.has(d.id)).classed("off", (d) => !!set && !set.has(d.id));
    linkSel.classed("on", (l) => !!n && (l.source === n || l.skill === n)).classed("off", (l) => !!n && l.source !== n && l.skill !== n);
    if (!n) { cT.text(""); cN.text(skills.length); cL.text(VR.tx("k-center")); caption.innerHTML = ""; return; }
    const label = title(n);
    cT.text(label.length > 24 ? label.slice(0, 23) + "…" : label);
    cN.text(n.links.length);
    cL.text(VR.tx(n.type === "skill" ? (n.links.length === 1 ? "k-place" : "k-places") : "k-skills"));
    const others = n.links.map((l) => VR.esc(title(n.type === "skill" ? l.source : l.skill))).join(" · ");
    caption.innerHTML = !n.links.length ? `<strong>${VR.esc(label)}</strong> · ${VR.t("k-none")}`
      : `<strong>${VR.esc(label)}</strong> · ${n.type === "skill" ? VR.t("k-used", { n: n.links.length }) : VR.t("k-uses")} ${others}`;
  }
  function pin(n) { pinned = n; highlight(n); }

  VR.register(render);
  narrow.addEventListener("change", render);
})();
