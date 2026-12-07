/* About — an orthographic globe (canvas land + SVG markers) with the places on the résumé.
   Selecting a place flies the globe to it and lists what happened there. */
(function () {
  "use strict";
  const R = window.RESUME, VR = window.VR, L = R.locations;
  const host = document.getElementById("globe");
  const CAT_CLS = (c) => "bg-" + c;

  const itemsAt = (id) => {
    const out = R.experience.filter((d) => d.location === id).map((d) => ({ role: d, cls: CAT_CLS(d.category) }));
    if (id === R.education.campus) {
      out.push({ key: "edu-ms-h", sub: "Palm Beach Atlantic University", cls: "bg-neutral" }, { key: "edu-bs-h", sub: "Palm Beach Atlantic University", cls: "bg-neutral" },
        { key: "j-tennis", subKey: "j-tennis-sub", cls: "bg-sport" });
    }
    return out;
  };
  const places = Object.keys(L).map((id) => ({ id, ...L[id], items: itemsAt(id) }));
  const byId = new Map(places.map((p) => [p.id, p]));
  const km = Math.round((d3.geoDistance(L.bh.coords, L.wpb.coords) * 6371) / 10) * 10;
  const nCountries = new Set(places.map((p) => p.region.split(", ").pop())).size;
  const nItems = (n) => (n === 1 ? VR.tx("j-item") : VR.tx("j-items", { n }));

  const HOME = { center: [-64, 4], zoom: 1 };
  const state = { rotate: [-HOME.center[0], -HOME.center[1]], k: HOME.zoom, selected: null, hub: null };
  let size = 0, land = null, borders = null, ctx;
  const projection = d3.geoOrthographic().clipAngle(90).precision(0.4);
  const canvas = d3.select(host).append("canvas").attr("aria-hidden", "true");
  const svg = d3.select(host).append("svg");
  const gRoutes = svg.append("g"), gMarkers = svg.append("g"), gCallouts = svg.append("g");
  const graticule = d3.geoGraticule10();

  const routes = [{ from: "bh", to: "wpb", cls: "route" }, { from: "wpb", to: "dal", cls: "route-remote" }]
    .map((r) => ({ ...r, geo: { type: "LineString", coordinates: [L[r.from].coords, L[r.to].coords] } }));
  const routeSel = gRoutes.selectAll("path").data(routes).join("path").attr("class", (d) => d.cls);
  const radius = (p) => 5 + 2 * Math.sqrt(p.items.length);
  const markerSel = gMarkers.selectAll("g").data(places).join("g").attr("class", (d) => "marker" + (d.remote ? " remote" : "")).on("click", (e, d) => select(d.id));
  markerSel.append("circle").attr("class", "halo").attr("r", (d) => radius(d) + 5);
  markerSel.append("circle").attr("class", "core").attr("r", radius);
  markerSel.each(function (d) { VR.tip.bind(this, () => `<span class="t-meta">${VR.t("reg-" + d.hub)}</span><strong>${VR.esc(d.name)}</strong>${nItems(d.items.length)}`); });

  function resize() {
    size = host.clientWidth;
    if (!size) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.attr("width", size * dpr).attr("height", size * dpr);
    ctx = canvas.node().getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    svg.attr("viewBox", `0 0 ${size} ${size}`);
    draw();
  }

  function draw() {
    if (!size) return;
    projection.translate([size / 2, size / 2]).scale((size / 2 - 6) * state.k).rotate(state.rotate);
    const path = d3.geoPath(projection, ctx), r = Math.min(projection.scale(), size);
    ctx.clearRect(0, 0, size, size);
    const g = ctx.createRadialGradient(size / 2 - r * 0.3, size / 2 - r * 0.35, r * 0.1, size / 2, size / 2, r);
    g.addColorStop(0, VR.css("--globe-sea-1")); g.addColorStop(1, VR.css("--globe-sea-2"));
    ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); path(graticule); ctx.strokeStyle = VR.css("--globe-coast"); ctx.globalAlpha = 0.18; ctx.lineWidth = 0.6; ctx.stroke(); ctx.globalAlpha = 1;
    if (land) { ctx.beginPath(); path(land); ctx.fillStyle = VR.css("--globe-land"); ctx.fill(); ctx.strokeStyle = VR.css("--globe-coast"); ctx.lineWidth = 0.7; ctx.stroke(); }
    if (borders) { ctx.beginPath(); path(borders); ctx.strokeStyle = VR.css("--globe-coast"); ctx.globalAlpha = 0.55; ctx.lineWidth = 0.5; ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.beginPath(); path({ type: "Sphere" }); ctx.strokeStyle = VR.css("--globe-coast"); ctx.lineWidth = 1.2; ctx.stroke();

    const svgPath = d3.geoPath(projection);
    routeSel.attr("d", (d) => svgPath(d.geo));
    const center = [-state.rotate[0], -state.rotate[1]];
    const vis = (c) => d3.geoDistance(c, center) < Math.PI / 2 - 0.02;
    markerSel.attr("display", (d) => (vis(d.coords) ? null : "none")).attr("transform", (d) => `translate(${projection(d.coords)})`).classed("selected", (d) => d.id === state.selected);
    drawCallouts(vis);
  }

  /* One label per hub when zoomed out, one per place inside the selected hub.
     Places a few km apart share a pixel, so labels fan out on leader lines. */
  function drawCallouts(vis) {
    let labels;
    if (state.hub) {
      labels = places.filter((p) => p.hub === state.hub && vis(p.coords)).map((p) => ({ id: p.id, pt: projection(p.coords), title: p.name, sub: nItems(p.items.length) }));
    } else {
      labels = Object.entries(R.hubs).filter(([, h]) => vis(h.center)).map(([id, h]) => {
        const ps = places.filter((p) => p.hub === id);
        return { id: ps[0].id, hub: id, pt: projection(h.center), title: VR.tx("hub-" + id), sub: ps.length > 1 ? VR.tx("j-places", { n: ps.length }) : ps[0].remote ? VR.tx("j-remote-role") : VR.tx("j-place") };
      });
    }
    labels.sort((p, q) => p.pt[1] - q.pt[1]);
    const gap = state.hub ? 40 : 32, dx = Math.min(70, size * 0.14);
    labels.forEach((l, i) => {
      l.side = l.pt[0] > size * 0.62 ? -1 : 1;
      l.y = l.pt[1] - (state.hub ? ((labels.length - 1) * gap) / 2 - i * gap : 0);
      if (i && l.y - labels[i - 1].y < gap) l.y = labels[i - 1].y + gap;
      l.x = l.pt[0] + l.side * dx;
    });
    const sel = gCallouts.selectAll("g").data(labels, (d) => (d.hub || "") + d.id).join((en) => {
      const g = en.append("g").attr("class", "callout").style("cursor", "pointer").on("click", (e, d) => select(d.id));
      g.append("line"); g.append("text").attr("class", "t"); g.append("text").attr("class", "sub");
      return g;
    });
    sel.select("line").attr("x1", (d) => d.pt[0] + d.side * 10).attr("y1", (d) => d.pt[1]).attr("x2", (d) => d.x - d.side * 6).attr("y2", (d) => d.y);
    sel.select(".t").attr("x", (d) => d.x).attr("y", (d) => d.y).attr("text-anchor", (d) => (d.side > 0 ? "start" : "end")).text((d) => d.title);
    sel.select(".sub").attr("x", (d) => d.x).attr("y", (d) => d.y + 14).attr("text-anchor", (d) => (d.side > 0 ? "start" : "end")).text((d) => d.sub);
  }

  let flight;
  function flyTo(center, k) {
    if (flight) flight.stop();
    const r1 = [-center[0], -center[1]];
    if (VR.reduced) { state.rotate = r1; state.k = k; draw(); return; }
    const k0 = state.k, ir = d3.interpolate(state.rotate.slice(), r1), ik = d3.interpolate(k0, k), dur = 1300;
    flight = d3.timer((el) => {
      const t = Math.min(1, el / dur), e = d3.easeCubicInOut(t);
      state.rotate = ir(e);
      state.k = ik(e) - Math.sin(Math.PI * t) * Math.min(k0, k) * 0.15;
      draw();
      if (t >= 1) flight.stop();
    });
  }
  d3.select(host).call(d3.drag().on("start", () => { if (flight) flight.stop(); }).on("drag", (e) => {
    const s = 0.35 / state.k;
    state.rotate = [state.rotate[0] + e.dx * s, Math.max(-70, Math.min(70, state.rotate[1] - e.dy * s))];
    draw();
  }));

  const list = document.getElementById("placeList"), detail = document.getElementById("placeDetail");
  list.addEventListener("click", (e) => { const b = e.target.closest(".place"); if (b) select(b.dataset.id === state.selected ? null : b.dataset.id); });
  detail.addEventListener("click", (e) => {
    const a = e.target.closest("[data-role]"); if (!a) return;
    e.preventDefault();
    const h = document.querySelector(`#experience [data-i18n="${a.dataset.role}"]`);
    VR.jump(h && (h.closest(".xp-role") || h.closest(".xp-item")));
  });

  function renderText() {
    host.setAttribute("aria-label", VR.tx("j-h", { c: nCountries, p: places.length }));
    document.getElementById("journeyLede").innerHTML = VR.t("j-lede", { km: km.toLocaleString(VR.lang() === "pt" ? "pt-BR" : VR.lang()) });
    list.innerHTML = places.map((p) => `
      <button type="button" class="place" data-id="${p.id}" aria-pressed="${p.id === state.selected}">
        <b>${VR.esc(p.name)}</b><span>${VR.t("reg-" + p.hub)}${p.remote ? " · " + VR.t("j-remote") : ""}</span>
        <span class="count" aria-hidden="true">${p.items.map((i) => `<i class="${i.cls}"></i>`).join("")}</span>
      </button>`).join("");
    const p = byId.get(state.selected);
    if (!p) {
      detail.innerHTML = `<h3>${VR.t("j-h", { c: nCountries, p: places.length })}</h3><p class="sub">${VR.t("j-note")}</p>`;
    } else {
      detail.innerHTML = `
        <h3>${VR.esc(p.name)}</h3><p class="sub">${VR.t("reg-" + p.hub)}${p.remote ? " · " + VR.t("j-remote-note") : ""}</p>
        <ul class="place-items">${p.items.map((i) => `<li><i class="${i.cls}"></i>${i.role
          ? `<a href="#experience" data-role="${VR.roleKey(i.role.id)}"><b>${VR.esc(VR.roleTitle(i.role))}</b><span>${VR.esc(i.role.org)} · ${VR.dateRange(i.role)}</span></a>`
          : `<div><b>${VR.t(i.key)}</b><span>${i.subKey ? VR.t(i.subKey) : i.sub}</span></div>`}</li>`).join("")}</ul>`;
    }
    draw();
  }

  function select(id) {
    state.selected = id;
    const p = byId.get(id);
    state.hub = p ? p.hub : null;
    renderText();
    if (p) flyTo(R.hubs[p.hub].center, R.hubs[p.hub].zoom); else flyTo(HOME.center, HOME.zoom);
  }
  document.getElementById("globeReset").addEventListener("click", () => select(null));

  resize();
  VR.register(renderText);
  VR.onResize(resize);
  VR.onTheme(() => requestAnimationFrame(draw));
  VR.onVisible(document.getElementById("journeyViz"), () => { if (!size) resize(); });

  /* Map data is loaded only when the globe is about to scroll into view. */
  const loader = new IntersectionObserver((en) => {
    if (!en[0].isIntersecting) return;
    loader.disconnect();
    Promise.all([d3.json("data/land-50m.json"), d3.json("data/countries-110m.json")]).then(([l, c]) => {
      land = topojson.feature(l, l.objects.land);
      borders = topojson.mesh(c, c.objects.countries, (p, q) => p !== q);
      draw();
    }).catch(() => { /* the globe still works without coastlines */ });
  }, { rootMargin: "600px" });
  loader.observe(host);
})();
