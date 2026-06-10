/* =========================================================================
   Austro Control Strategie-Cockpit — Demodaten (FIKTIV)
   Alle Zahlen sind illustrativ und dienen ausschließlich der Demonstration
   im Rahmen eines Bewerbungsgesprächs. Quelle der strategischen Themen:
   öffentlich verfügbare Informationen (SES2+, Aviation Strategy 2040+,
   Dronespace, ESTC, FRAW, TRAVIS, Part-IS).
   ========================================================================= */

const DATA = {
  meta: {
    period: "Q2 2026",
    stand: "10.06.2026",
    owner: "Leitung Strategische Entwicklung & PMO",
  },

  /* ---------- Strategy Map: 4 BSC-Perspektiven (Public-Value-Variante) ---------- */
  perspectives: [
    {
      id: "fin",
      name: "Wirtschaftlichkeit",
      sub: "Cost-Efficiency im SES-Performance-Scheme",
      color: "#0e4f8a",
      objectives: [
        { id: "F1", title: "Kosteneffizienz je Service Unit steigern" },
        { id: "F2", title: "Drittmarkt- & Digitalerlöse ausbauen (TRIAC, Digital Services)" },
        { id: "F3", title: "Kapitaldisziplin im Modernisierungsportfolio sichern" },
      ],
    },
    {
      id: "cust",
      name: "Stakeholder & Kunden",
      sub: "Airlines, BMIMI/EASA, Flughäfen, Drohnenwirtschaft, Öffentlichkeit",
      color: "#9a1b2f",
      objectives: [
        { id: "K1", title: "Verlässliche Kapazität: ATFM-Delay minimieren" },
        { id: "K2", title: "Digitale Services für Luftraumnutzer ausbauen" },
        { id: "K3", title: "Vertrauen als Behörde: schnelle, transparente Verfahren" },
      ],
    },
    {
      id: "proc",
      name: "Interne Prozesse",
      sub: "Safety, Environment, Capacity — operative Exzellenz",
      color: "#1d6b4f",
      objectives: [
        { id: "P1", title: "Safety-Performance auf Spitzenniveau halten" },
        { id: "P2", title: "Umweltleistung: Free Route & effiziente Trajektorien" },
        { id: "P3", title: "Modernisierung industrialisieren (Remote Tower, UTM)" },
        { id: "P4", title: "Cyber-Resilienz nach Part-IS verankern" },
      ],
    },
    {
      id: "learn",
      name: "Lernen & Entwicklung",
      sub: "Menschen, Skills, Kultur, Daten",
      color: "#8a5a0e",
      objectives: [
        { id: "L1", title: "ATCO-Pipeline & Schlüsselkompetenzen sichern" },
        { id: "L2", title: "Daten- & KI-Kompetenz aufbauen (TRAVIS & Co.)" },
        { id: "L3", title: "Change-Kultur im regulierten Umfeld stärken" },
      ],
    },
  ],

  /* Ursache-Wirkungs-Beziehungen (von unten nach oben) */
  links: [
    ["L1", "P1"], ["L1", "K1"],
    ["L2", "P2"], ["L2", "P3"],
    ["L3", "P3"], ["L3", "P4"],
    ["P1", "K1"], ["P1", "K3"],
    ["P2", "K1"], ["P2", "F1"],
    ["P3", "K2"], ["P3", "F1"], ["P3", "F2"],
    ["P4", "K3"], ["P4", "F3"],
    ["K1", "F1"], ["K2", "F2"], ["K3", "F1"],
  ],

  /* ---------- Balanced Scorecard: KPIs je Ziel (fiktive Werte) ---------- */
  kpis: [
    // Wirtschaftlichkeit
    { obj: "F1", name: "Determined Unit Cost en-route", ist: 67.8, ziel: 66.5, unit: "€/SU", dir: "down", trend: [70.1, 69.2, 68.4, 67.8], status: "gelb" },
    { obj: "F1", name: "Kostendeckungsgrad ANS", ist: 101.5, ziel: 100, unit: "%", dir: "up", trend: [97.8, 99.1, 100.6, 101.5], status: "gruen" },
    { obj: "F2", name: "Drittmarkterlöse (TRIAC, Digital Services)", ist: 8.2, ziel: 10.0, unit: "Mio €", dir: "up", trend: [4.1, 5.6, 7.0, 8.2], status: "gelb" },
    { obj: "F3", name: "CAPEX-Plantreue Portfolio", ist: 92, ziel: 90, unit: "%", dir: "up", trend: [84, 88, 90, 92], status: "gruen" },
    // Stakeholder & Kunden
    { obj: "K1", name: "En-route ATFM-Delay", ist: 0.28, ziel: 0.25, unit: "min/Flug", dir: "down", trend: [0.41, 0.36, 0.31, 0.28], status: "gelb" },
    { obj: "K1", name: "Kapazitätsbereitstellung vs. NM-Zusage", ist: 98, ziel: 100, unit: "%", dir: "up", trend: [93, 95, 97, 98], status: "gelb" },
    { obj: "K2", name: "Aktive Dronespace-Registrierungen", ist: 152, ziel: 165, unit: "Tsd.", dir: "up", trend: [98, 121, 138, 152], status: "gruen" },
    { obj: "K2", name: "Digitale Flugplanfreigaben UTM", ist: 87, ziel: 85, unit: "%", dir: "up", trend: [61, 72, 81, 87], status: "gruen" },
    { obj: "K3", name: "Durchlaufzeit Lizenzanträge (Median)", ist: 12, ziel: 10, unit: "Tage", dir: "down", trend: [21, 17, 14, 12], status: "gelb" },
    { obj: "K3", name: "Stakeholder-Zufriedenheit (Survey)", ist: 4.1, ziel: 4.2, unit: "/5", dir: "up", trend: [3.7, 3.9, 4.0, 4.1], status: "gruen" },
    // Interne Prozesse
    { obj: "P1", name: "Schwere Runway Incursions (Kat. A/B)", ist: 0, ziel: 0, unit: "Anz.", dir: "down", trend: [0, 0, 0, 0], status: "gruen" },
    { obj: "P1", name: "SMS-Reifegrad (EASA EoSM)", ist: 88, ziel: 90, unit: "Pkt.", dir: "up", trend: [79, 83, 86, 88], status: "gruen" },
    { obj: "P2", name: "CO₂-Einsparung Free Route (FRAW)", ist: 28, ziel: 32, unit: "kt/Jahr", dir: "up", trend: [16, 21, 25, 28], status: "gelb" },
    { obj: "P2", name: "Horizontale Flugeffizienz (KEA)", ist: 96.4, ziel: 96.8, unit: "%", dir: "up", trend: [95.6, 95.9, 96.2, 96.4], status: "gelb" },
    { obj: "P3", name: "Remote-Tower-Programm: Meilensteintreue", ist: 86, ziel: 90, unit: "%", dir: "up", trend: [71, 78, 82, 86], status: "gelb" },
    { obj: "P4", name: "Part-IS ISMS-Umsetzungsgrad", ist: 64, ziel: 75, unit: "%", dir: "up", trend: [22, 38, 51, 64], status: "rot" },
    // Lernen & Entwicklung
    { obj: "L1", name: "ATCO in Ausbildung", ist: 38, ziel: 45, unit: "Pers.", dir: "up", trend: [24, 29, 34, 38], status: "gelb" },
    { obj: "L1", name: "Fluktuation Schlüsselfunktionen", ist: 3.8, ziel: 4.0, unit: "%", dir: "down", trend: [5.2, 4.6, 4.1, 3.8], status: "gruen" },
    { obj: "L2", name: "Mitarbeitende mit Daten-/KI-Zertifizierung", ist: 145, ziel: 200, unit: "Pers.", dir: "up", trend: [40, 75, 110, 145], status: "gelb" },
    { obj: "L3", name: "Engagement-Index (Pulse-Survey)", ist: 72, ziel: 75, unit: "Pkt.", dir: "up", trend: [66, 68, 70, 72], status: "gruen" },
  ],

  /* ---------- OKRs Q2/2026: Unternehmensebene + Kaskade ---------- */
  okrs: [
    {
      level: "Unternehmen",
      owner: "Geschäftsführung",
      objective: "O1 — Wir liefern die zugesagte Kapazität für den Sommer 2026 ohne Abstriche bei der Safety.",
      linked: ["K1", "P1", "L1"],
      krs: [
        { text: "En-route ATFM-Delay im Sommerquartal ≤ 0,25 min/Flug", progress: 70, conf: "mittel" },
        { text: "100 % der dem Network Manager zugesagten Sektorstunden bereitgestellt", progress: 82, conf: "hoch" },
        { text: "12 zusätzliche ATCO-Ausbildungsplätze besetzt (Kurs H2/2026)", progress: 58, conf: "mittel" },
      ],
    },
    {
      level: "Unternehmen",
      owner: "Geschäftsführung",
      objective: "O2 — Wir machen Modernisierung messbar: Remote Tower, UTM und Free Route liefern sichtbare Benefits.",
      linked: ["P2", "P3", "K2"],
      krs: [
        { text: "Standortentscheidung Remote Tower Domestic getroffen & MoC Level 2 gestartet", progress: 75, conf: "hoch" },
        { text: "Dronespace: 2 BOS-Organisationen (Blaulicht) produktiv angebunden", progress: 50, conf: "mittel" },
        { text: "FRAW-Erweiterung: +4 kt CO₂-Einsparung p. a. nachgewiesen", progress: 65, conf: "hoch" },
      ],
    },
    {
      level: "Unternehmen",
      owner: "Geschäftsführung",
      objective: "O3 — Wir erfüllen SES2+ und Part-IS proaktiv statt reaktiv.",
      linked: ["P4", "K3", "F1"],
      krs: [
        { text: "Entwurf Performance Plan RP4 intern konsentiert (Safety/Env/Cap/Cost)", progress: 60, conf: "mittel" },
        { text: "Part-IS: ISMS-Scope-Dokumentation 100 %, Umsetzungsgrad ≥ 75 %", progress: 55, conf: "niedrig" },
        { text: "Digitale Behördendienste: 80 % der Lizenzanträge volldigital", progress: 72, conf: "hoch" },
      ],
    },
    {
      level: "Strategische Entwicklung & PMO",
      owner: "S. Schirmer",
      objective: "O4 — Wir schaffen Portfolio-Transparenz: eine Wahrheit über Status, Risiken und Benefits aller Programme.",
      linked: ["F3", "P3", "L3"],
      krs: [
        { text: "Portfolio-Dashboard mit Monatszyklus etabliert, 100 % Programme angebunden", progress: 80, conf: "hoch" },
        { text: "Benefits-Realization-Plan für Top-5-Programme verabschiedet", progress: 45, conf: "mittel" },
        { text: "Priorisierungs-Heuristik (Beitrag × Pflicht × Reife) im Portfolio-Board verankert", progress: 67, conf: "hoch" },
      ],
    },
    {
      level: "Strategische Entwicklung & PMO",
      owner: "S. Schirmer",
      objective: "O5 — Wir heben den PMO-Reifegrad von 'Structured' auf 'Integrated'.",
      linked: ["L3", "F3"],
      krs: [
        { text: "Stage-Gate-Prozess inkl. MoC-Schnittstelle (SMS) dokumentiert & pilotiert", progress: 62, conf: "mittel" },
        { text: "Ressourcen-Kapazitätsmodell für Schlüsselrollen (ATSEP, Safety, IT) live", progress: 38, conf: "niedrig" },
        { text: "Quartals-Strategiereview (BSC→OKR-Kaskade) mit GF durchgeführt", progress: 100, conf: "hoch" },
      ],
    },
    {
      level: "Operations / ATM",
      owner: "Bereichsleitung OPS",
      objective: "O6 — Wir stabilisieren die Sommerkapazität durch flexible Sektorisierung.",
      linked: ["K1", "L1"],
      krs: [
        { text: "Flex-Rostering in 2 ACC-Sektorgruppen produktiv", progress: 55, conf: "mittel" },
        { text: "Wetterbedingte Delay-Minuten ggü. 2025 um 15 % reduziert (TRAVIS-Einsatz)", progress: 48, conf: "mittel" },
      ],
    },
    {
      level: "Technik / CNS",
      owner: "Bereichsleitung Technik",
      objective: "O7 — Wir bauen die technische Basis für ortsunabhängige Services.",
      linked: ["P3", "P4"],
      krs: [
        { text: "ESTC-Kameraketten an 2 Standorten abgenommen", progress: 70, conf: "hoch" },
        { text: "Part-IS-Härtung der Tower-Plattform: 100 % kritischer Findings geschlossen", progress: 42, conf: "niedrig" },
      ],
    },
  ],

  /* ---------- PMO-Portfolio (fiktive Programme/Projekte) ---------- */
  projects: [
    {
      id: "PRJ-01", name: "SES2+ Performance Plan RP4", typ: "Pflichtprogramm",
      phase: "Definition", status: "gelb", progress: 35,
      budget: 1.8, spent: 0.5, beitrag: 5, risiko: 3, reife: 2,
      pflicht: "VO (EU) 2024/2803", bsc: ["F1", "K1"], okr: "O3",
      milestone: "Konsentierter Planentwurf an BMIMI", due: "Q4 2026",
      kommentar: "Abstimmung der Cost-Efficiency-Ziele mit Kapazitätsausbau ist der kritische Pfad.",
    },
    {
      id: "PRJ-02", name: "Dronespace Scale-up / U-space", typ: "Wachstum",
      phase: "Rollout", status: "gruen", progress: 68,
      budget: 6.4, spent: 4.1, beitrag: 5, risiko: 2, reife: 4,
      pflicht: "EU-Drohnen-VO / U-space", bsc: ["K2", "P3"], okr: "O2",
      milestone: "BOS-Anbindung Landespolizei (Pilot)", due: "Q3 2026",
      kommentar: "Award-prämierte Plattform; Skalierung auf Behörden & kritische Infrastruktur läuft.",
    },
    {
      id: "PRJ-03", name: "Remote Tower Domestic 2029 (ESTC)", typ: "Transformationsprogramm",
      phase: "Realisierung", status: "gelb", progress: 42,
      budget: 24.0, spent: 9.6, beitrag: 5, risiko: 4, reife: 3,
      pflicht: "—", bsc: ["P3", "F1"], okr: "O2",
      milestone: "Standortentscheidung & MoC Level 2", due: "Q3 2026",
      kommentar: "Größtes Einzelprogramm; Abhängigkeit von Part-IS-Härtung und Personalverfügbarkeit ATSEP.",
    },
    {
      id: "PRJ-04", name: "FRAW Cross-Border-Erweiterung", typ: "Umwelt/Effizienz",
      phase: "Ausbau", status: "gruen", progress: 74,
      budget: 3.2, spent: 2.3, beitrag: 4, risiko: 2, reife: 4,
      pflicht: "SES Performance Scheme (Env)", bsc: ["P2", "F1"], okr: "O2",
      milestone: "Cross-Border-Sektoren mit FAB-CE-Partner aktiv", due: "Q1 2027",
      kommentar: "Liefert direkt auf das Umwelt-KPI (KEA) und die CO₂-Bilanz ein.",
    },
    {
      id: "PRJ-05", name: "TRAVIS-Skalierung (KI-Wetterrouting)", typ: "Innovation",
      phase: "Pilot → Produkt", status: "gruen", progress: 56,
      budget: 2.1, spent: 1.0, beitrag: 3, risiko: 2, reife: 3,
      pflicht: "—", bsc: ["P2", "L2", "F2"], okr: "O6",
      milestone: "Integration in OPS-Planungsprozess Sommer", due: "Q3 2026",
      kommentar: "Potenzial für Drittmarktvermarktung über Digital Services GmbH.",
    },
    {
      id: "PRJ-06", name: "Part-IS / ISMS-Programm", typ: "Pflichtprogramm",
      phase: "Aufbau", status: "rot", progress: 38,
      budget: 4.5, spent: 1.9, beitrag: 4, risiko: 5, reife: 2,
      pflicht: "Part-IS / VO (EU) 2018/1139", bsc: ["P4", "K3"], okr: "O3",
      milestone: "Schließung kritischer Findings Tower-Plattform", due: "Q4 2026",
      kommentar: "Ressourcenengpass Security-Engineering; Eskalation im Portfolio-Board, Recovery-Plan aktiv.",
    },
    {
      id: "PRJ-07", name: "Digitale Behördendienste 2.0", typ: "Digitalisierung",
      phase: "Rollout", status: "gruen", progress: 71,
      budget: 2.8, spent: 1.8, beitrag: 3, risiko: 2, reife: 4,
      pflicht: "E-Government-Vorgaben", bsc: ["K3"], okr: "O3",
      milestone: "Volldigitale Lizenzverlängerung live", due: "Q3 2026",
      kommentar: "Direkt spürbarer Nutzen für Pilot:innen und Luftfahrtunternehmen.",
    },
    {
      id: "PRJ-08", name: "ATCO-Kapazitätsprogramm", typ: "Befähigung",
      phase: "Umsetzung", status: "gelb", progress: 52,
      budget: 5.6, spent: 2.7, beitrag: 5, risiko: 4, reife: 3,
      pflicht: "NM-Kapazitätszusagen", bsc: ["L1", "K1"], okr: "O1",
      milestone: "Kursstart H2/2026 voll besetzt", due: "Q3 2026",
      kommentar: "Lessons Learned Sommer 2024: strukturelle Engpässe nur über Pipeline + Sektorisierung lösbar.",
    },
  ],
};
