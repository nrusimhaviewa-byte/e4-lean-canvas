# E4 Lean Canvas Hub

Interactive, print-ready HTML viewer for all **E4 Enterprise Innovation Lean Canvases**, built using the classic 9-block Ash Maurya Lean Canvas grid.

## Live View (GitHub Pages)
Enable GitHub Pages in **Settings → Pages → Branch: `main` / `(root)`** to view live at:
`https://nrusimhaviewa-byte.github.io/e4-lean-canvas/`

Or open `index.html` directly in any browser (zero build steps required).

## Included E4 Cases
| Code | Case Title | Focus Plane | Target KPIs |
| :--- | :--- | :--- | :--- |
| **E4-01** | Global Reliability Command Center (GRCC) | Reactive & Governance | 80–90% alert suppression, 40–60% MTTR reduction, <15 min auto-PIR |
| **E4-02** | NEXUS — Enterprise Technology Dependency Intelligence | Preventive & Knowledge Graph | 60% less impact analysis effort, 30–50% fewer change incidents, DORA Art. 8/9 |

## Appending New E4 Cases
All canvases are data-driven from [`cases.js`](./cases.js). To add a new E4 case (`E4-03`, `E4-04`, etc.), simply append a new case object to `window.E4_CASES` in `cases.js`—the navigation tabs, 9-block Lean Canvas grid, and Portfolio Summary table update automatically.
