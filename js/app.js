/* Austro Control Strategie-Cockpit (Demo) — Rendering */
(function () {
  "use strict";

  const main = document.getElementById("main");
  document.getElementById("meta-period").textContent =
    DATA.meta.period + " · Stand " + DATA.meta.stand;

  const PERSP_BY_OBJ = {};
  DATA.perspectives.forEach((p) =>
    p.objectives.forEach((o) => (PERSP_BY_OBJ[o.id] = p))
  );
  const OBJ_BY_ID = {};
  DATA.perspectives.forEach((p) =>
    p.objectives.forEach((o) => (OBJ_BY_ID[o.id] = o))
  );

  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const fmt = (n) =>
    typeof n === "number"
      ? n.toLocaleString("de-AT", { maximumFractionDigits: 2 })
      : n;

  function statusBadge(s) {
    const label = { gruen: "Plan", gelb: "Beobachten", rot: "Eskaliert" }[s] || s;
    return `<span class="badge ${s}"><span class="dot ${s}"></span>${label}</span>`;
  }

  function objBadges(ids) {
    return ids
      .map((id) => {
        const o = OBJ_BY_ID[id];
        return `<span class="badge obj" title="${esc(o ? o.title : id)}">${id}</span>`;
      })
      .join(" ");
  }

  function sparkline(values, color) {
    const w = 110, h = 30, pad = 3;
    const min = Math.min(...values), max = Math.max(...values);
    const span = max - min || 1;
    const pts = values
      .map((v, i) => {
        const x = pad + (i * (w - 2 * pad)) / (values.length - 1);
        const y = h - pad - ((v - min) / span) * (h - 2 * pad);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    const last = pts.split(" ").pop().split(",");
    return `<svg class="kpi-spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="${last[0]}" cy="${last[1]}" r="3" fill="${color}"/>
    </svg>`;
  }

  function trendClass(k) {
    const a = k.trend[k.trend.length - 2], b = k.trend[k.trend.length - 1];
    if (a === b) return "trend-flat";
    const improving = k.dir === "up" ? b > a : b < a;
    return improving ? "trend-up" : "trend-down";
  }

  function progressBar(pct, status) {
    return `<div class="progress-cell"><div class="bar ${status || ""}"><span style="width:${pct}%"></span></div><span class="pct">${pct}%</span></div>`;
  }

  /* ===================== Überblick ===================== */
  function viewOverview() {
    const headline = [
      { label: "Safety · Runway Incursions A/B", kpi: DATA.kpis.find((k) => k.obj === "P1" && k.name.includes("Runway")) },
      { label: "Capacity · En-route ATFM-Delay", kpi: DATA.kpis.find((k) => k.name.includes("ATFM")) },
      { label: "Environment · CO₂ Free Route", kpi: DATA.kpis.find((k) => k.name.includes("CO₂")) },
      { label: "Cost-Efficiency · Unit Cost", kpi: DATA.kpis.find((k) => k.name.includes("Unit Cost")) },
    ];
    const tiles = headline
      .map(({ label, kpi }) => {
        const col = { gruen: "#1d8a4f", gelb: "#c98a00", rot: "#c8102e" }[kpi.status];
        return `<div class="card kpi-tile">
          <div class="kpi-label">${esc(label)}</div>
          <div class="kpi-value">${fmt(kpi.ist)} <small>${esc(kpi.unit)}</small><span class="${trendClass(kpi)}"></span></div>
          <div class="kpi-target">Ziel: ${kpi.dir === "down" ? "≤" : "≥"} ${fmt(kpi.ziel)} ${esc(kpi.unit)} · ${statusBadge(kpi.status)}</div>
          ${sparkline(kpi.trend, col)}
        </div>`;
      })
      .join("");

    const counts = { gruen: 0, gelb: 0, rot: 0 };
    DATA.projects.forEach((p) => counts[p.status]++);
    const budget = DATA.projects.reduce((s, p) => s + p.budget, 0);
    const spent = DATA.projects.reduce((s, p) => s + p.spent, 0);

    const okrAvg = Math.round(
      DATA.okrs.flatMap((o) => o.krs).reduce((s, kr) => s + kr.progress, 0) /
        DATA.okrs.flatMap((o) => o.krs).length
    );

    const attention = DATA.projects
      .filter((p) => p.status !== "gruen")
      .sort((a, b) => b.risiko - a.risiko)
      .map(
        (p) => `<tr>
          <td><span class="proj-name">${esc(p.name)}</span><div class="proj-typ">${esc(p.id)} · ${esc(p.phase)}</div></td>
          <td>${statusBadge(p.status)}</td>
          <td>${esc(p.milestone)} <span class="badge neutral">${esc(p.due)}</span></td>
          <td>${esc(p.kommentar)}</td>
        </tr>`
      )
      .join("");

    return `
      <h1 class="view-title">Executive-Überblick</h1>
      <p class="view-sub">Strategische Lage auf einen Blick — entlang der vier Dimensionen des
      SES-Performance-Scheme (Safety, Capacity, Environment, Cost-Efficiency), verbunden mit
      OKR-Fortschritt und Portfolio-Gesundheit.</p>

      <div class="grid cols-4">${tiles}</div>

      <div class="section grid cols-3">
        <div class="card">
          <h3>Portfolio-Gesundheit</h3>
          <p style="font-size:28px;font-weight:800;margin:0 0 6px">${DATA.projects.length} <small style="font-size:14px;color:var(--muted);font-weight:600">Programme/Projekte</small></p>
          <p style="margin:0 0 10px">
            <span class="badge gruen">${counts.gruen} im Plan</span>
            <span class="badge gelb">${counts.gelb} beobachten</span>
            <span class="badge rot">${counts.rot} eskaliert</span>
          </p>
          <div class="hint">Budget gesamt: ${fmt(budget)} Mio € · verbraucht: ${fmt(spent)} Mio € (${Math.round((spent / budget) * 100)} %)</div>
        </div>
        <div class="card">
          <h3>OKR-Fortschritt ${esc(DATA.meta.period)}</h3>
          <p style="font-size:28px;font-weight:800;margin:0 0 8px">${okrAvg} %</p>
          ${progressBar(okrAvg, okrAvg >= 67 ? "gruen" : okrAvg >= 40 ? "gelb" : "rot")}
          <div class="hint" style="margin-top:10px">Ø über ${DATA.okrs.flatMap((o) => o.krs).length} Key Results auf ${DATA.okrs.length} Objectives (Unternehmen + Bereiche). Zielband Quartalsmitte: 40–60 %.</div>
        </div>
        <div class="card">
          <h3>Strategischer Rahmen</h3>
          <ul style="margin:0;padding-left:18px;font-size:13.5px">
            <li><strong>SES2+</strong> (VO (EU) 2024/2803): Performance Plan RP4 in Definition</li>
            <li><strong>Aviation Strategy 2040+</strong>: Klimaneutralität 2040, Drohnenintegration</li>
            <li><strong>Modernisierung</strong>: Remote Tower 2029, Dronespace, FRAW, TRAVIS</li>
            <li><strong>Part-IS</strong>: Cyber-Resilienz als Pflichtprogramm</li>
          </ul>
        </div>
      </div>

      <div class="section">
        <div class="section-head">
          <h2>Management Attention</h2>
          <span class="hint">Programme mit Status Gelb/Rot — sortiert nach Risiko</span>
        </div>
        <div class="card proj-table-wrap">
          <table>
            <thead><tr><th>Programm</th><th>Status</th><th>Nächster Meilenstein</th><th>Kommentar / Maßnahme</th></tr></thead>
            <tbody>${attention}</tbody>
          </table>
        </div>
      </div>`;
  }

  /* ===================== Strategy Map ===================== */
  function viewMap() {
    const W = 1100, rowH = 150, padX = 30, headerW = 170;
    const H = DATA.perspectives.length * rowH + 20;
    const nodeH = 58, gapY = 10;

    const pos = {};
    let svgNodes = "", svgRows = "";
    DATA.perspectives.forEach((p, ri) => {
      const y0 = 10 + ri * rowH;
      svgRows += `<rect x="0" y="${y0}" width="${W}" height="${rowH - gapY}" rx="12" fill="${p.color}" opacity="0.06"/>
        <text x="16" y="${y0 + 30}" font-size="14" font-weight="700" fill="${p.color}">${esc(p.name)}</text>
        <text x="16" y="${y0 + 48}" font-size="10.5" fill="#5d6b7a">${esc(p.sub)}</text>`;
      const n = p.objectives.length;
      const areaW = W - headerW - padX;
      const nodeW = Math.min(250, areaW / n - 16);
      p.objectives.forEach((o, i) => {
        const x = headerW + (i + 0.5) * (areaW / n) - nodeW / 2;
        const y = y0 + (rowH - gapY - nodeH) / 2 + 8;
        pos[o.id] = { x: x + nodeW / 2, top: y, bottom: y + nodeH };
        const words = o.title.split(" ");
        let lines = [""], li = 0;
        words.forEach((w) => {
          if ((lines[li] + " " + w).trim().length > 30) { lines.push(w); li++; }
          else lines[li] = (lines[li] + " " + w).trim();
        });
        const tspans = lines
          .map((l, k) => `<tspan x="${x + nodeW / 2}" dy="${k === 0 ? 0 : 13}">${esc(l)}</tspan>`)
          .join("");
        const ty = y + nodeH / 2 - ((lines.length - 1) * 13) / 2 + 4;
        svgNodes += `<g class="map-node" data-obj="${o.id}">
          <rect x="${x}" y="${y}" width="${nodeW}" height="${nodeH}" rx="10" fill="${p.color}"/>
          <text x="${x + 10}" y="${y + 16}" font-size="10" font-weight="700" fill="rgba(255,255,255,.75)">${o.id}</text>
          <text y="${ty}" font-size="11.5" font-weight="600" fill="#fff" text-anchor="middle">${tspans}</text>
        </g>`;
      });
    });

    let svgEdges = "";
    DATA.links.forEach(([from, to], i) => {
      const a = pos[from], b = pos[to];
      if (!a || !b) return;
      svgEdges += `<path class="map-edge" data-from="${from}" data-to="${to}"
        d="M ${a.x} ${a.top} C ${a.x} ${a.top - 34}, ${b.x} ${b.bottom + 34}, ${b.x} ${b.bottom}"
        fill="none" stroke="#11253e" stroke-width="1.6" opacity="0.22" marker-end="url(#arr)"/>`;
    });

    const legend = DATA.perspectives
      .map((p) => `<span style="--c:${p.color}">${esc(p.name)}</span>`)
      .join("");

    return `
      <h1 class="view-title">Strategy Map</h1>
      <p class="view-sub">Ursache-Wirkungs-Logik nach Kaplan/Norton: Investitionen in Menschen und
      Fähigkeiten treiben exzellente Prozesse, diese schaffen Stakeholder-Nutzen und sichern die
      Wirtschaftlichkeit. <strong>Ziel anklicken</strong>, um verknüpfte KPIs, OKRs und Programme zu sehen.</p>
      <div class="card map-wrap">
        <svg class="map-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="#11253e" opacity="0.45"/>
            </marker>
          </defs>
          ${svgRows}${svgEdges}${svgNodes}
        </svg>
        <div class="map-legend">${legend}</div>
      </div>
      <div class="map-detail" id="map-detail">
        <div class="card"><span class="empty">Kein Ziel ausgewählt. Klicken Sie auf ein Ziel in der Strategy Map, um die Verknüpfung zu KPIs, OKRs und PMO-Programmen anzuzeigen — so wird „Strategie → Messung → Umsetzung“ in einer Linie sichtbar.</span></div>
      </div>`;
  }

  function bindMap() {
    const detail = document.getElementById("map-detail");
    const nodes = main.querySelectorAll(".map-node");
    const edges = main.querySelectorAll(".map-edge");
    let selected = null;

    nodes.forEach((node) => {
      node.addEventListener("click", () => {
        const id = node.dataset.obj;
        if (selected === id) { selected = null; reset(); return; }
        selected = id;
        const related = new Set([id]);
        DATA.links.forEach(([f, t]) => {
          if (f === id) related.add(t);
          if (t === id) related.add(f);
        });
        nodes.forEach((n) => n.classList.toggle("dim", !related.has(n.dataset.obj)));
        edges.forEach((e) =>
          e.classList.toggle("dim", e.dataset.from !== id && e.dataset.to !== id)
        );
        edges.forEach((e) =>
          e.classList.toggle("hot", e.dataset.from === id || e.dataset.to === id)
        );
        renderDetail(id);
      });
    });

    function reset() {
      nodes.forEach((n) => n.classList.remove("dim"));
      edges.forEach((e) => e.classList.remove("dim", "hot"));
      detail.innerHTML = `<div class="card"><span class="empty">Kein Ziel ausgewählt.</span></div>`;
    }

    function renderDetail(id) {
      const o = OBJ_BY_ID[id];
      const p = PERSP_BY_OBJ[id];
      const kpis = DATA.kpis.filter((k) => k.obj === id);
      const okrs = DATA.okrs.filter((ok) => ok.linked.includes(id));
      const projects = DATA.projects.filter((pr) => pr.bsc.includes(id));

      const kpiRows = kpis
        .map(
          (k) => `<tr><td>${esc(k.name)}</td>
            <td class="num">${fmt(k.ist)} ${esc(k.unit)}</td>
            <td class="num">${k.dir === "down" ? "≤" : "≥"} ${fmt(k.ziel)} ${esc(k.unit)}</td>
            <td>${statusBadge(k.status)}</td></tr>`
        )
        .join("") || `<tr><td colspan="4" class="hint">Keine KPIs hinterlegt.</td></tr>`;

      const okrList = okrs
        .map((ok) => `<li><strong>${esc(ok.objective.split(" — ")[0])}</strong> (${esc(ok.level)}): ${esc(ok.objective.split(" — ")[1] || "")}</li>`)
        .join("") || "<li class='hint'>Keine OKRs verknüpft.</li>";

      const prjList = projects
        .map((pr) => `<li><strong>${esc(pr.name)}</strong> — ${statusBadge(pr.status)} · ${pr.progress} %</li>`)
        .join("") || "<li class='hint'>Keine Programme verknüpft.</li>";

      detail.innerHTML = `<div class="card persp-card" style="--pc:${p.color}">
        <h3>${id} · ${esc(o.title)} <span class="badge neutral">${esc(p.name)}</span></h3>
        <div class="grid cols-2">
          <div>
            <h3 style="font-size:13px;color:var(--muted)">Messung (BSC-KPIs)</h3>
            <table><thead><tr><th>KPI</th><th class="num">Ist</th><th class="num">Ziel</th><th>Status</th></tr></thead><tbody>${kpiRows}</tbody></table>
          </div>
          <div>
            <h3 style="font-size:13px;color:var(--muted)">Umsetzung</h3>
            <p style="margin:4px 0 2px;font-weight:700;font-size:13px">Verknüpfte OKRs</p>
            <ul style="margin:0 0 10px;padding-left:18px;font-size:13.5px">${okrList}</ul>
            <p style="margin:4px 0 2px;font-weight:700;font-size:13px">PMO-Programme</p>
            <ul style="margin:0;padding-left:18px;font-size:13.5px">${prjList}</ul>
          </div>
        </div>
      </div>`;
      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  /* ===================== Balanced Scorecard ===================== */
  function viewBSC() {
    const cards = DATA.perspectives
      .map((p) => {
        const rows = p.objectives
          .map((o) => {
            const kpis = DATA.kpis.filter((k) => k.obj === o.id);
            return kpis
              .map(
                (k, i) => `<tr>
                  ${i === 0 ? `<td rowspan="${kpis.length}" style="width:30%"><strong>${o.id}</strong> ${esc(o.title)}</td>` : ""}
                  <td>${esc(k.name)}<span class="${trendClass(k)}"></span></td>
                  <td class="num">${fmt(k.ist)} ${esc(k.unit)}</td>
                  <td class="num">${k.dir === "down" ? "≤" : "≥"} ${fmt(k.ziel)} ${esc(k.unit)}</td>
                  <td>${statusBadge(k.status)}</td>
                </tr>`
              )
              .join("");
          })
          .join("");
        return `<div class="card persp-card" style="--pc:${p.color}">
          <h3>${esc(p.name)}</h3>
          <p class="persp-sub">${esc(p.sub)}</p>
          <div class="proj-table-wrap"><table>
            <thead><tr><th>Strategisches Ziel</th><th>KPI</th><th class="num">Ist</th><th class="num">Ziel</th><th>Status</th></tr></thead>
            <tbody>${rows}</tbody>
          </table></div>
        </div>`;
      })
      .join("");

    return `
      <h1 class="view-title">Balanced Scorecard</h1>
      <p class="view-sub">Die BSC ist der <strong>Kompass</strong>: Sie übersetzt die Strategie
      (Aviation Strategy 2040+, SES2+-Performance-Ziele) in messbare Ziele über vier Perspektiven.
      Trend-Pfeile zeigen die Entwicklung der letzten vier Quartale; die Ampel bewertet die Zielerreichung.</p>
      <div class="grid" style="gap:18px">${cards}</div>`;
  }

  /* ===================== OKRs ===================== */
  function viewOKR() {
    const groups = {};
    DATA.okrs.forEach((o) => (groups[o.level] = groups[o.level] || []).push(o));

    const sections = Object.entries(groups)
      .map(([level, okrs]) => {
        const cards = okrs
          .map((o) => {
            const krs = o.krs
              .map(
                (kr) => `<div class="kr-row">
                  <div class="kr-text">${esc(kr.text)}</div>
                  ${progressBar(kr.progress, kr.progress >= 67 ? "gruen" : kr.progress >= 40 ? "gelb" : "rot")}
                  <div class="conf ${kr.conf}">Konfidenz: ${kr.conf}</div>
                </div>`
              )
              .join("");
            const isPMO = level.includes("PMO");
            return `<div class="card okr-card ${isPMO ? "pmo" : ""}">
              <div class="okr-head">
                <span class="okr-level">${esc(level)} · ${esc(o.owner)}</span>
              </div>
              <div class="okr-objective">${esc(o.objective)}</div>
              <div class="okr-links">Wirkt auf: ${objBadges(o.linked)}</div>
              ${krs}
            </div>`;
          })
          .join("");
        return `<div class="section">
          <div class="section-head"><h2>${esc(level)}</h2></div>
          <div class="grid" style="gap:14px">${cards}</div>
        </div>`;
      })
      .join("");

    return `
      <h1 class="view-title">OKRs — ${esc(DATA.meta.period)}</h1>
      <p class="view-sub">OKR ist der <strong>Quartalsmotor</strong> zur BSC: Die Scorecard definiert
      das „Was“ (langfristige Ziele &amp; KPIs), die OKRs das „Wie“ in 90-Tage-Zyklen — kaskadiert von
      der Geschäftsführung in die Bereiche. Jedes Objective ist auf Ziele der Strategy Map gemappt
      (Badges), Konfidenz wird wöchentlich im Check-in aktualisiert.</p>
      ${sections}`;
  }

  /* ===================== Portfolio ===================== */
  function viewPortfolio() {
    const rows = DATA.projects
      .map(
        (p) => `<tr class="proj-row" data-id="${p.id}" style="cursor:pointer">
          <td><span class="proj-name">${esc(p.name)}</span><div class="proj-typ">${p.id} · ${esc(p.typ)}</div></td>
          <td>${esc(p.phase)}</td>
          <td>${statusBadge(p.status)}</td>
          <td>${progressBar(p.progress, p.status)}</td>
          <td class="num">${fmt(p.budget)} / ${fmt(p.spent)}</td>
          <td>${objBadges(p.bsc)}</td>
          <td><span class="badge neutral">${esc(p.okr)}</span></td>
          <td>${esc(p.pflicht)}</td>
          <td>${esc(p.milestone)}<div class="proj-typ">${esc(p.due)}</div></td>
        </tr>
        <tr class="detail-row" data-for="${p.id}" hidden><td colspan="9">
          <strong>Lagebild:</strong> ${esc(p.kommentar)} &nbsp;·&nbsp;
          <strong>Priorisierung:</strong> strategischer Beitrag ${p.beitrag}/5, Risiko ${p.risiko}/5, operative Reife ${p.reife}/5.
        </td></tr>`
      )
      .join("");

    // Bubble-Chart: x = Risiko, y = strategischer Beitrag, Größe = Budget
    const W = 720, H = 420, padL = 70, padB = 60, padT = 30, padR = 30;
    const x = (r) => padL + ((r - 0.5) / 5) * (W - padL - padR);
    const y = (b) => H - padB - ((b - 0.5) / 5) * (H - padT - padB);
    const statusCol = { gruen: "#1d8a4f", gelb: "#c98a00", rot: "#c8102e" };

    let grid = "";
    for (let i = 1; i <= 5; i++) {
      grid += `<line x1="${x(i)}" y1="${padT}" x2="${x(i)}" y2="${H - padB}" stroke="#e3e8ee"/>
        <text x="${x(i)}" y="${H - padB + 20}" font-size="11" text-anchor="middle" fill="#5d6b7a">${i}</text>
        <line x1="${padL}" y1="${y(i)}" x2="${W - padR}" y2="${y(i)}" stroke="#e3e8ee"/>
        <text x="${padL - 12}" y="${y(i) + 4}" font-size="11" text-anchor="end" fill="#5d6b7a">${i}</text>`;
    }
    const quadrant = `<rect x="${x(3)}" y="${padT}" width="${W - padR - x(3)}" height="${y(3) - padT}" fill="#c8102e" opacity="0.05"/>
      <text x="${W - padR - 8}" y="${padT + 18}" font-size="11" font-weight="600" text-anchor="end" fill="#9a1b2f">hoher Beitrag · hohes Risiko → aktiv steuern</text>`;

    const bubbles = DATA.projects
      .map((p) => {
        const r = 8 + Math.sqrt(p.budget) * 4.4;
        const jitter = (parseInt(p.id.slice(-2), 10) % 3 - 1) * 10;
        return `<g class="bubble" data-id="${p.id}">
          <circle cx="${x(p.risiko) + jitter}" cy="${y(p.beitrag) + jitter}" r="${r.toFixed(1)}"
            fill="${statusCol[p.status]}" opacity="0.75" stroke="#fff" stroke-width="2"/>
          <text x="${x(p.risiko) + jitter}" y="${y(p.beitrag) + jitter + 3.5}" font-size="9.5" font-weight="700" fill="#fff" text-anchor="middle">${p.id.replace("PRJ-", "P")}</text>
          <title>${esc(p.name)} — Beitrag ${p.beitrag}/5, Risiko ${p.risiko}/5, Budget ${fmt(p.budget)} Mio €</title>
        </g>`;
      })
      .join("");

    return `
      <h1 class="view-title">PMO-Portfolio</h1>
      <p class="view-sub">Eine Wahrheit über alle Modernisierungs- und Pflichtprogramme: Status,
      Fortschritt, Budget und die Verknüpfung zurück zur Strategie (BSC-Ziel, OKR). Priorisiert
      nach der Heuristik <strong>strategischer Beitrag × regulatorische Pflicht × operative Reife</strong>
      — in Anlehnung an die MoP-Praktiken „Prioritize“ und „Balance“. Zeile anklicken für das Lagebild.</p>

      <div class="card proj-table-wrap">
        <table>
          <thead><tr>
            <th>Programm / Projekt</th><th>Phase</th><th>Status</th><th>Fortschritt</th>
            <th class="num">Budget / Ist (Mio €)</th><th>BSC-Ziel</th><th>OKR</th>
            <th>Regulatorische Pflicht</th><th>Nächster Meilenstein</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>

      <div class="section">
        <div class="section-head">
          <h2>Priorisierungs-Matrix</h2>
          <span class="hint">Blasengröße = Budget · Farbe = Status · Beschriftung = Projekt-Nr.</span>
        </div>
        <div class="card">
          <svg class="matrix-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
            ${grid}${quadrant}
            <text x="${(padL + W - padR) / 2}" y="${H - 14}" font-size="12.5" font-weight="600" text-anchor="middle" fill="#1c2733">Risiko (regulatorisch · Safety · Lieferanten · Ressourcen) →</text>
            <text x="20" y="${(padT + H - padB) / 2}" font-size="12.5" font-weight="600" text-anchor="middle" fill="#1c2733" transform="rotate(-90 20 ${(padT + H - padB) / 2})">Strategischer Beitrag →</text>
            ${bubbles}
          </svg>
        </div>
      </div>

      <div class="section grid cols-3">
        <div class="card"><h3>Governance-Takt</h3>
          <ul style="margin:0;padding-left:18px;font-size:13.5px">
            <li><strong>Wöchentlich:</strong> OKR-Check-in je Bereich (Konfidenz)</li>
            <li><strong>Monatlich:</strong> Portfolio-Board — Status, Risiken, Entscheidungen</li>
            <li><strong>Quartal:</strong> Strategiereview GF (BSC → OKR-Setting)</li>
            <li><strong>Jährlich:</strong> Strategy-Map-Review, Benefits-Bilanz</li>
          </ul>
        </div>
        <div class="card"><h3>Stage-Gates &amp; MoC</h3>
          <p style="font-size:13.5px;margin:0">Jedes Gate prüft neben Business Case und Ressourcen
          auch die <strong>Management-of-Change</strong>-Pflichten im SMS (ICAO Annex 19): Level-1
          für kleine Änderungen, Level-2 mit vollem Safety Risk Assessment und
          Accountable-Manager-Sign-off für komplexe Vorhaben wie Remote Tower.</p>
        </div>
        <div class="card"><h3>Benefits Realization</h3>
          <p style="font-size:13.5px;margin:0">Jedes Programm trägt definierte Benefits auf
          BSC-KPIs (z.&nbsp;B. FRAW → CO₂/KEA, Dronespace → digitale Freigabequote, ESTC →
          Unit Cost). Benefits werden nach Go-Live 4 Quartale nachverfolgt — nicht nur
          Projektabschluss, sondern Wirkungsnachweis.</p>
        </div>
      </div>`;
  }

  function bindPortfolio() {
    main.querySelectorAll(".proj-row").forEach((row) => {
      row.addEventListener("click", () => {
        const d = main.querySelector(`.detail-row[data-for="${row.dataset.id}"]`);
        if (d) d.hidden = !d.hidden;
      });
    });
    main.querySelectorAll(".bubble").forEach((b) => {
      b.addEventListener("click", () => {
        const d = main.querySelector(`.detail-row[data-for="${b.dataset.id}"]`);
        if (d) {
          d.hidden = false;
          d.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  /* ===================== Router ===================== */
  const views = {
    overview: { render: viewOverview },
    map: { render: viewMap, bind: bindMap },
    bsc: { render: viewBSC },
    okr: { render: viewOKR },
    portfolio: { render: viewPortfolio, bind: bindPortfolio },
  };

  function show(name) {
    const v = views[name] || views.overview;
    main.innerHTML = v.render();
    if (v.bind) v.bind();
    document.querySelectorAll(".tab").forEach((t) =>
      t.classList.toggle("active", t.dataset.view === name)
    );
    window.scrollTo({ top: 0 });
  }

  document.getElementById("tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (btn) {
      show(btn.dataset.view);
      history.replaceState(null, "", "#" + btn.dataset.view);
    }
  });

  show((location.hash || "#overview").slice(1));
})();
