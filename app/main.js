// Nusantara in Numbers — the whole site in one file: hash router, SVG charts,
// sortable tables, province search, compare tool. No network, no libraries:
// every chart is drawn from data.js into inline SVG.

import {
  META, HEADLINE, POPULATION_SERIES, GROWTH_SERIES, POVERTY_SERIES,
  LIFE_SERIES, SECTORS, AGE_GROUPS, TRADE, PEOPLE, PROVINCES, FINDINGS,
} from "./data.js";

const app = document.getElementById("app");
const NAVY = "#102a43", TEAL = "#0e7c6b", GOLD = "#c98a1b", RED = "#b3382e";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n, d = 1) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);

// ---------- tiny SVG chart helpers ----------
function svgOpen(w, h) { return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="chart">`; }

function lineChart(series, getY, { w = 640, h = 260, color = TEAL, yLabel = "", pointEvery = 2 } = {}) {
  const padL = 46, padR = 14, padT = 14, padB = 30;
  const vals = series.map(getY);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo, pad = span * 0.15;
  lo -= pad; hi += pad;
  const X = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const pts = series.map((s, i) => `${X(i).toFixed(1)},${Y(getY(s)).toFixed(1)}`).join(" ");
  let grid = "";
  for (let t = 0; t <= 3; t++) {
    const v = lo + (hi - lo) * (t / 3), y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e6eaed" stroke-width="1"/>`
      + `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#5d6b7a">${yLabel}${fmt(v, Math.abs(v) < 20 ? 1 : 0)}</text>`;
  }
  const labels = series.map((s, i) => i % pointEvery === 0 || i === series.length - 1
    ? `<text x="${X(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5d6b7a">${s.year}</text>` : "").join("");
  const dots = series.map((s, i) => `<circle cx="${X(i)}" cy="${Y(getY(s))}" r="3.2" fill="#fff" stroke="${color}" stroke-width="2"/>`).join("");
  const area = `${padL},${Y(lo)} ${pts} ${X(series.length - 1)},${Y(lo)}`;
  return `${svgOpen(w, h)}${grid}<polygon points="${area}" fill="${color}" opacity="0.08"/>`
    + `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`
    + `${dots}${labels}</svg>`;
}

function barChart(series, getY, getLabel, { w = 640, h = 260, color = TEAL, neg = RED } = {}) {
  const padL = 46, padR = 14, padT = 14, padB = 30;
  const vals = series.map(getY);
  const lo = Math.min(0, ...vals), hi = Math.max(...vals);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const slot = (w - padL - padR) / series.length, bw = Math.min(34, slot * 0.62);
  let out = svgOpen(w, h);
  out += `<line x1="${padL}" y1="${Y(0)}" x2="${w - padR}" y2="${Y(0)}" stroke="#9aa7b4" stroke-width="1"/>`;
  out += `<text x="${padL - 6}" y="${Y(hi) + 4}" text-anchor="end" font-size="11" fill="#5d6b7a">${fmt(hi, 1)}</text>`;
  series.forEach((s, i) => {
    const v = getY(s), x = padL + i * slot + (slot - bw) / 2;
    const y = v >= 0 ? Y(v) : Y(0), hh = Math.abs(Y(v) - Y(0));
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(hh, 1).toFixed(1)}" rx="3" fill="${v < 0 ? neg : color}"/>`;
    out += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1d2733">${fmt(v, 1)}</text>`;
    out += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5d6b7a">${getLabel(s)}</text>`;
  });
  return out + "</svg>";
}

function donut(parts, { size = 220, thickness = 34 } = {}) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = size / 2, cy = size / 2, r = (size - thickness) / 2;
  const colors = [TEAL, NAVY, GOLD, "#3a7ca5", "#7a9e7e", "#b3562e", "#6b7fa3"];
  let a0 = -Math.PI / 2, arcs = "";
  parts.forEach((p, i) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${thickness}"/>`;
    a0 = a1;
  });
  const legend = parts.map((p, i) =>
    `<div class="legend"><span><i style="background:${colors[i % colors.length]}"></i>${esc(p.label)} — <b>${fmt(p.value, 1)}%</b></span></div>`).join("");
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">`
    + `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="donut chart">${arcs}`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="bold" fill="${NAVY}">${fmt(total, 0)}%</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5d6b7a">of population</text></svg>`
    + `<div>${legend}</div></div>`;
}

function hbarRows(rows, maxV, unit = "") {
  return rows.map((r) => {
    const pct = Math.max(2, (r.value / maxV) * 100);
    return `<div class="sector-row"><span>${esc(r.label)}</span>`
      + `<span class="track"><span class="fill${r.alt ? " alt" : ""}" style="display:block;width:${pct.toFixed(1)}%"></span></span>`
      + `<span class="pct">${fmt(r.value, 1)}${unit}</span></div>`;
  }).join("");
}

const srcLine = (s) => `<p class="src">Source: ${esc(s)}. Figures rounded; see About for methods.</p>`;
const kpiCard = (k) => `<div class="kpi"><div class="label">${esc(k.label)}</div>`
  + `<div class="value">${esc(k.value)}</div><div class="note">${esc(k.note)}</div>`
  + (k.delta ? `<div class="delta ${k.delta.startsWith("−") ? "down" : "up"}">${esc(k.delta)}</div>` : "") + `</div>`;

// ---------- views ----------
function viewOverview() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  const maxPop = top5[0].pop;
  return `
  <div class="hero">
    <h1>Indonesia in numbers: 281.6 million people, 38 provinces, one story.</h1>
    <p>The national statistics site for the world's fourth-largest country — population,
    economy, health and education, from official estimates, drawn as charts you can
    actually read. No logins, no tracking, works offline.</p>
    <div class="meta">${esc(META.edition)} · UPDATED ${esc(META.updated.toUpperCase())} · ${esc(META.sources[0])}</div>
    <div class="chips"><span class="chip">📊 6 headline indicators</span><span class="chip">🗺️ All 38 provinces</span><span class="chip">📈 10-year series</span><span class="chip">⚖️ Province compare</span></div>
  </div>
  <section><div class="kpis">${HEADLINE.map(kpiCard).join("")}</div></section>
  <section>
    <div class="grid2">
      <div class="panel"><h3>Population, 2015–2025</h3>
        <p class="sub">Total population, millions. Growth is slowing: +0.9% a year now, vs +1.3% in 2015.</p>
        ${lineChart(POPULATION_SERIES, (s) => s.pop, { yLabel: "" })}
        ${srcLine("BPS population projections & 2020 Census")}
      </div>
      <div class="panel"><h3>Who lives here</h3>
        <p class="sub">Age structure, 2024. Two in three Indonesians are of working age.</p>
        ${donut(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })))}
        ${srcLine("BPS, 2024 population structure")}
      </div>
    </div>
  </section>
  <section>
    <div class="grid2">
      <div class="panel"><h3>Biggest provinces</h3>
        <p class="sub">Population in millions, 2024. Java's three provinces top the list by far.</p>
        ${hbarRows(top5.map((p) => ({ label: p.name, value: p.pop })), maxPop, "M")}
        <p style="margin:14px 0 0"><a href="#/regions">See all 38 provinces →</a></p>
      </div>
      <div class="panel"><h3>What the numbers say</h3>
        <p class="sub">Six findings from this edition.</p>
        ${FINDINGS.slice(0, 3).map((f) => `<div class="finding"><b>${esc(f.k)}</b><p>${esc(f.v)}</p></div>`).join("")}
        <p style="margin:6px 0 0"><a href="#/about">How the figures are made →</a></p>
      </div>
    </div>
  </section>`;
}

function viewPopulation() {
  const densest = [...PROVINCES].sort((a, b) => b.density - a.density).slice(0, 8);
  return `
  <section><div class="section-head"><h2>Population</h2><p>How many, how old, where they live — 2015 to 2025.</p></div></section>
  <section><div class="kpis">
    ${kpiCard({ label: "Population (2024)", value: "281.6M", note: "4th in the world, after India, China, US", delta: "+0.9% vs 2023" })}
    ${kpiCard({ label: "Median age", value: "30.5 yrs", note: "Half the country is under 31", delta: "+0.4 yrs vs 2020" })}
    ${kpiCard({ label: "Density", value: "147 /km²", note: "But Jakarta: 15,930 /km²", delta: "Land area 1.9M km²" })}
  </div></section>
  <section>
    <div class="panel"><h3>Population growth, 2015–2025</h3>
      <p class="sub">Millions of people. The curve bends: annual growth fell from 1.3% to 0.9% over the decade.</p>
      <div class="tabs" id="popTabs">
        <button data-range="all" class="on">2015–2025</button>
        <button data-range="recent">2020–2025</button>
      </div>
      <div id="popChart">${lineChart(POPULATION_SERIES, (s) => s.pop)}</div>
      ${srcLine("BPS population projections, 2020 Census base")}
    </div>
  </section>
  <section>
    <div class="grid2">
      <div class="panel"><h3>Age structure</h3>
        <p class="sub">Share of population by age band, 2024.</p>
        ${hbarRows(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), 40.2, "%")}
        <p class="sub" style="margin-top:12px">Dependency ratio: 47 dependents per 100 working-age people — the demographic dividend window is open.</p>
      </div>
      <div class="panel"><h3>Densest provinces</h3>
        <p class="sub">People per km², 2024. Jakarta is in a league of its own.</p>
        <table class="data"><thead><tr><th>Province</th><th class="num">Density</th><th class="num">Pop (M)</th></tr></thead><tbody>
        ${densest.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${p.density.toLocaleString("en-US")}</td><td class="num">${fmt(p.pop)}</td></tr>`).join("")}
        </tbody></table>
        ${srcLine("BPS, 2024")}
      </div>
    </div>
  </section>`;
}

function viewEconomy() {
  const maxSector = Math.max(...SECTORS.map((s) => s.share));
  return `
  <section><div class="section-head"><h2>Economy</h2><p>Output, growth, trade and prices — the $1.4 trillion economy.</p></div></section>
  <section><div class="kpis">
    ${kpiCard({ label: "GDP (2024)", value: "$1,396B", note: "16th largest economy in the world", delta: "+5.03% real growth" })}
    ${kpiCard({ label: "GDP per capita", value: "$4,960", note: "Rp 79.5 million per person", delta: "+4.1% vs 2023" })}
    ${kpiCard({ label: "Inflation (2024)", value: "1.57%", note: "Lowest since 2020", delta: "Target 1.5–3.5%" })}
  </div></section>
  <section>
    <div class="grid2">
      <div class="panel"><h3>Real GDP growth, 2015–2024</h3>
        <p class="sub">Annual % change. Only one negative year in the decade: the pandemic (−2.07%).</p>
        ${barChart(GROWTH_SERIES, (s) => s.g, (s) => String(s.year).slice(2))}
        ${srcLine("BPS national accounts")}
      </div>
      <div class="panel"><h3>What the economy makes</h3>
        <p class="sub">Share of GDP by sector, 2024. Manufacturing is still the largest single sector.</p>
        ${hbarRows(SECTORS.slice(0, 8).map((s, i) => ({ label: s.name, value: s.share, alt: i % 2 === 1 })), maxSector, "%")}
        <p style="margin:12px 0 0"><a href="#/regions">See where output is produced →</a></p>
      </div>
    </div>
  </section>
  <section>
    <div class="panel"><h3>Trade & prices</h3>
      <p class="sub">The external side of the economy, 2024.</p>
      <div class="grid3">${TRADE.map((t) => `<div class="kpi"><div class="label">${esc(t.label)}</div><div class="value" style="font-size:28px">${esc(t.value)}</div><div class="note">${esc(t.note)}</div></div>`).join("")}</div>
      ${srcLine("BPS trade statistics & Bank Indonesia")}
    </div>
  </section>
  <section><div class="note"><b>Reading the growth chart:</b> 5% a year compounds fast — at 5.03% the economy
  doubles in about 14 years. The 2020 dip is the COVID-19 recession; the rebound (3.70% in 2021, 5.31% in 2022)
  is the fastest two-year recovery in the region's large economies.</div></section>`;
}

function viewPeople() {
  return `
  <section><div class="section-head"><h2>People</h2><p>Health, schooling and living standards — how life is changing.</p></div></section>
  <section><div class="kpis">
    ${kpiCard({ label: "Life expectancy", value: "74.2 yrs", note: "Women 76.4 · Men 72.2", delta: "+3.2 yrs since 2015" })}
    ${kpiCard({ label: "Poverty rate", value: "9.03%", note: "March 2024 — lowest on record", delta: "−2.10 pt since 2015" })}
    ${kpiCard({ label: "Literacy, 15+", value: "96.0%", note: "Youth (15–24): 99.8%", delta: "+1.9 pt since 2015" })}
  </div></section>
  <section>
    <div class="grid2">
      <div class="panel"><h3>Poverty is falling — slowly</h3>
        <p class="sub">Poverty rate, % of population, March each year. The 2020 spike is the pandemic.</p>
        ${lineChart(POVERTY_SERIES, (s) => s.p, { color: RED, yLabel: "" })}
        ${srcLine("BPS, Susenas March")}
      </div>
      <div class="panel"><h3>People live longer</h3>
        <p class="sub">Life expectancy at birth, years. Up 3.2 years in a decade.</p>
        ${lineChart(LIFE_SERIES, (s) => s.v, { yLabel: "" })}
        ${srcLine("BPS, 2015–2024")}
      </div>
    </div>
  </section>
  <section>
    <div class="panel"><h3>Health & education at a glance</h3>
      <p class="sub">Eight indicators that describe everyday life.</p>
      <div class="grid3">${PEOPLE.map((t) => `<div class="kpi"><div class="label">${esc(t.label)}</div><div class="value" style="font-size:28px">${esc(t.value)}</div><div class="note">${esc(t.note)}</div></div>`).join("")}</div>
      ${srcLine("BPS, World Bank, APJII 2024")}
    </div>
  </section>`;
}

// ---------- regions: searchable, sortable, selectable ----------
let regionState = { q: "", sort: "pop", dir: -1, selected: "West Java" };

function regionRows() {
  const q = regionState.q.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  const key = regionState.sort;
  rows = [...rows].sort((a, b) => (a[key] - b[key]) * regionState.dir);
  return rows;
}

function viewRegions() {
  const rows = regionRows();
  const arrow = (k) => regionState.sort === k ? (regionState.dir === -1 ? " ▼" : " ▲") : "";
  const detail = PROVINCES.find((p) => p.name === regionState.selected) || PROVINCES[0];
  const share = (detail.pop / totalPop) * 100;
  return `
  <section><div class="section-head"><h2>Regions</h2><p>All 38 provinces. Search, sort by any column, click a row for detail.</p></div></section>
  <section>
    <div class="panel">
      <div class="toolbar">
        <input type="search" id="regionSearch" placeholder="Search province or island — try “java”, “papua”, “sulawesi”…" value="${esc(regionState.q)}" aria-label="Search provinces">
        <span class="count" id="regionCount">${rows.length} of 38 provinces · sum of provincial estimates ${fmt(totalPop, 1)}M</span>
      </div>
      <div style="overflow-x:auto">
      <table class="data" id="regionTable"><thead><tr>
        <th data-sort="name">Province${arrow("name")}</th>
        <th>Island</th>
        <th class="num" data-sort="pop">Pop (M)${arrow("pop")}</th>
        <th class="num" data-sort="density">Density /km²${arrow("density")}</th>
        <th class="num" data-sort="grdp">GRDP/cap (Rp M)${arrow("grdp")}</th>
        <th class="num" data-sort="poverty">Poverty %${arrow("poverty")}</th>
        <th class="num" data-sort="literacy">Literacy %${arrow("literacy")}</th>
      </tr></thead><tbody>
      ${rows.map((p) => `<tr data-name="${esc(p.name)}" class="${p.name === regionState.selected ? "selected" : ""}">
        <td><b>${esc(p.name)}</b></td><td>${esc(p.island)}</td>
        <td class="num">${fmt(p.pop)}</td><td class="num">${p.density.toLocaleString("en-US")}</td>
        <td class="num">${fmt(p.grdp, 1)}</td><td class="num">${fmt(p.poverty, 2)}</td><td class="num">${fmt(p.literacy, 1)}</td></tr>`).join("")
      || `<tr><td colspan="7" class="empty">No province matches “${esc(regionState.q)}”. Try “java” or “papua”.</td></tr>`}
      </tbody></table>
      </div>
      <p class="src">Source: BPS provincial estimates, mid-2024; GRDP per capita 2024; poverty March 2024. Click a column header to sort.</p>
    </div>
  </section>
  <section>
    <div class="panel"><h3>${esc(detail.name)} in detail</h3>
      <p class="sub">${esc(detail.island)} · ${fmt(share, 1)}% of Indonesia's people · selected from the table above.</p>
      <div class="kpis" style="grid-template-columns:repeat(3,1fr)">
        ${kpiCard({ label: "Population", value: fmt(detail.pop, 2) + "M", note: `${fmt(share, 1)}% of the nation` })}
        ${kpiCard({ label: "GRDP per capita", value: "Rp " + fmt(detail.grdp, 1) + "M", note: detail.grdp >= 100 ? "Above the national average" : "Below the national average" })}
        ${kpiCard({ label: "Poverty rate", value: fmt(detail.poverty, 2) + "%", note: detail.poverty <= 9.03 ? "Below the national 9.03%" : "Above the national 9.03%" })}
      </div>
      <div style="margin-top:16px">
        ${hbarRows([
          { label: "Population share", value: share },
          { label: "Literacy", value: detail.literacy },
          { label: "Density (÷100)", value: Math.min(100, detail.density / 100) },
        ], 100, "%")}
      </div>
    </div>
  </section>`;
}

// ---------- compare ----------
let compareState = { a: "West Java", b: "Jakarta" };

function compareCard(p) {
  return `<div class="panel"><h3>${esc(p.name)}</h3><p class="sub">${esc(p.island)} · 2024</p>
    <div class="stat-line"><span>Population</span><b>${fmt(p.pop, 2)}M</b></div>
    <div class="stat-line"><span>Density</span><b>${p.density.toLocaleString("en-US")} /km²</b></div>
    <div class="stat-line"><span>GRDP per capita</span><b>Rp ${fmt(p.grdp, 1)}M</b></div>
    <div class="stat-line"><span>Poverty rate</span><b>${fmt(p.poverty, 2)}%</b></div>
    <div class="stat-line"><span>Literacy, 15+</span><b>${fmt(p.literacy, 1)}%</b></div></div>`;
}

function viewCompare() {
  const a = PROVINCES.find((p) => p.name === compareState.a);
  const b = PROVINCES.find((p) => p.name === compareState.b);
  const opts = (sel) => PROVINCES.map((p) => `<option ${p.name === sel ? "selected" : ""}>${esc(p.name)}</option>`).join("");
  const richer = a.grdp >= b.grdp ? a.name : b.name;
  const poorer = a.poverty <= b.poverty ? a.name : b.name;
  return `
  <section><div class="section-head"><h2>Compare provinces</h2><p>Pick any two of the 38 provinces and see them side by side.</p></div></section>
  <section>
    <div class="toolbar">
      <select id="cmpA" aria-label="First province">${opts(compareState.a)}</select>
      <span class="vs">vs</span>
      <select id="cmpB" aria-label="Second province">${opts(compareState.b)}</select>
    </div>
    <div class="compare-grid">${compareCard(a)}${compareCard(b)}</div>
    <div class="panel" style="margin-top:16px"><h3>Verdict</h3>
      <p style="margin:4px 0"><span class="winner">${esc(richer)}</span> produces more per person (GRDP/capita Rp ${fmt(Math.max(a.grdp, b.grdp), 1)}M vs Rp ${fmt(Math.min(a.grdp, b.grdp), 1)}M),
      while <span class="winner">${esc(poorer)}</span> has the lower poverty rate (${fmt(Math.min(a.poverty, b.poverty), 2)}% vs ${fmt(Math.max(a.poverty, b.poverty), 2)}%).
      ${esc(a.name)} is ${a.pop > b.pop ? "larger" : "smaller"} — ${fmt(Math.max(a.pop, b.pop) / Math.min(a.pop, b.pop), 1)}× the population of ${esc(b.name === a.name ? a.name : (a.pop > b.pop ? b.name : a.name))}.</p>
    </div>
  </section>`;
}

function viewAbout() {
  return `
  <section><div class="section-head"><h2>About this site</h2><p>What it is, where the numbers come from, and how to read them.</p></div></section>
  <section>
    <div class="panel"><h3>What is Nusantara in Numbers?</h3>
      <p>An independent national statistics site for Indonesia: the headline indicators, ten-year
      series, and every province in one place, built to be read — charts first, tables second,
      jargon last. It runs entirely offline from its own files: no accounts, no tracking, no ads.</p>
      <h3 style="margin-top:22px">Sources</h3>
      ${META.sources.map((s) => `<p style="margin:4px 0">· ${esc(s)}</p>`).join("")}
      <h3 style="margin-top:22px">Methods & notes</h3>
      <p>Provincial populations are BPS mid-2024 estimates; national population is the 2020 Census
      base carried forward. Poverty is the March Susenas round. GRDP per capita is current-price
      2024. All figures are rounded for display — use the source publications for exact values.
      Where a figure is an estimate, the chart or table says so.</p>
      <h3 style="margin-top:22px">Findings</h3>
      ${FINDINGS.map((f) => `<div class="finding"><b>${esc(f.k)}</b><p>${esc(f.v)}</p></div>`).join("")}
      <div class="note" style="margin-top:16px">This site is not affiliated with BPS — Statistics Indonesia.
      It is an independent presentation of published official statistics.</div>
    </div>
  </section>`;
}

// ---------- router & wiring ----------
const ROUTES = { "": viewOverview, population: viewPopulation, economy: viewEconomy, people: viewPeople, regions: viewRegions, compare: viewCompare, about: viewAbout };

function render() {
  const route = (location.hash.replace(/^#\/?/, "").split("?")[0] || "");
  const view = ROUTES[route] || viewOverview;
  app.innerHTML = view();
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === route));
  window.scrollTo(0, 0);
  wire(route);
}

function wire(route) {
  if (route === "population") {
    document.querySelectorAll("#popTabs button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#popTabs button").forEach((b) => b.classList.remove("on"));
        btn.classList.add("on");
        const data = btn.dataset.range === "recent" ? POPULATION_SERIES.slice(5) : POPULATION_SERIES;
        document.getElementById("popChart").innerHTML = lineChart(data, (s) => s.pop);
      });
    });
  }
  if (route === "regions") {
    const search = document.getElementById("regionSearch");
    search.addEventListener("input", () => { regionState.q = search.value; refreshRegions(); });
    document.querySelectorAll("#regionTable th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const k = th.dataset.sort;
        if (regionState.sort === k) regionState.dir *= -1;
        else { regionState.sort = k; regionState.dir = k === "name" ? 1 : -1; }
        refreshRegions();
      });
    });
    document.querySelectorAll("#regionTable tbody tr[data-name]").forEach((tr) => {
      tr.addEventListener("click", () => { regionState.selected = tr.dataset.name; refreshRegions(); });
    });
  }
  if (route === "compare") {
    document.getElementById("cmpA").addEventListener("change", (e) => { compareState.a = e.target.value; render(); });
    document.getElementById("cmpB").addEventListener("change", (e) => { compareState.b = e.target.value; render(); });
  }
}

function refreshRegions() {
  const keepFocus = document.activeElement && document.activeElement.id === "regionSearch";
  const val = regionState.q;
  render();
  if (keepFocus) {
    const s = document.getElementById("regionSearch");
    s.focus(); s.setSelectionRange(val.length, val.length);
  }
}

document.getElementById("topSearch").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("topQuery").value.trim();
  if (!q) return;
  const hit = PROVINCES.find((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  regionState.q = q;
  if (hit) regionState.selected = hit.name;
  location.hash = "#/regions";
  if ((location.hash.replace(/^#\/?/, "") || "") === "regions") render();
});

window.addEventListener("hashchange", render);
render();
