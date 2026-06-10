# Strategie-Cockpit — Austro Control (Demo)

**Demonstrations-Dashboard für die Funktion „Leitung Strategische Entwicklung & PMO"**
Sven Schirmer · Juni 2026

> ⚠️ **Alle Daten sind fiktiv.** Dieses Dashboard ist eine methodische Demonstration für ein
> Bewerbungsgespräch und kein offizielles Dokument der Austro Control GmbH. Die strategischen
> Themen basieren auf öffentlich verfügbaren Informationen (SES2+, Aviation Strategy 2040+,
> Dronespace, ESTC/Remote Tower, FRAW, TRAVIS, Part-IS).

## Idee

Das Cockpit zeigt, wie eine Leitung Strategische Entwicklung & PMO Strategie und Umsetzung
in **einer durchgängigen Linie** verbindet:

```
Strategy Map (Ursache-Wirkung)
   └─► Balanced Scorecard (Messung — der „Kompass", jährlich)
          └─► OKRs (Fokus — der „Motor", quartalsweise)
                 └─► PMO-Portfolio (Umsetzung — Programme, Benefits, Risiken)
```

## Ansichten

| Ansicht | Inhalt |
|---|---|
| **Überblick** | Executive Summary entlang der vier SES-Performance-Dimensionen (Safety, Capacity, Environment, Cost-Efficiency), Portfolio-Gesundheit, OKR-Fortschritt, Management Attention |
| **Strategy Map** | Interaktive Kaplan/Norton-Karte mit 4 Perspektiven; Klick auf ein Ziel zeigt verknüpfte KPIs, OKRs und Programme |
| **Balanced Scorecard** | KPIs je strategischem Ziel mit Ist/Ziel, Trend und Ampel |
| **OKRs** | Quartals-OKRs der Geschäftsführung, kaskadiert in die Bereiche (inkl. Strategische Entwicklung & PMO), mit Fortschritt und Konfidenz |
| **PMO-Portfolio** | Programmübersicht mit Status, Budget, Meilensteinen und Rückverknüpfung zur Strategie; Priorisierungs-Matrix (Beitrag × Risiko × Budget); Governance-Takt, Stage-Gates/MoC, Benefits Realization |

## Methodische Grundlagen

- **Balanced Scorecard & Strategy Maps** (Kaplan/Norton) — Public-Value-Variante für einen ANSP mit Behördenfunktion
- **OKR** als operativer Quartalszyklus, gemappt auf BSC-Ziele
- **Portfoliomanagement** in Anlehnung an MoP (Understand–Categorize–Prioritize–Balance–Plan) und den PMI Standard for Portfolio Management
- **Management of Change** eingebettet ins Safety Management System (ICAO Annex 19, EASA-Rahmen)

## Technik

Statische Web-App ohne Build-Schritt: Vanilla JS + SVG, keine externen Abhängigkeiten außer
Webfonts. Einfach `index.html` öffnen oder via GitHub Pages hosten.

```
index.html       — Struktur & Navigation
css/styles.css   — Design
js/data.js       — Demodaten (BSC, OKRs, Portfolio)
js/app.js        — Rendering & Interaktion
```
