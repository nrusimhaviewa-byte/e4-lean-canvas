// E4 Enterprise Innovation — Lean Canvas Registry
// Append new E4 cases to this array to automatically render them in index.html.
window.E4_CASES = [
  {
    id: "case-1-grcc",
    code: "E4-01",
    shortTitle: "GRCC (Reliability Command Center)",
    title: "Global Reliability Command Center (GRCC)",
    category: "Reactive & Governance Plane",
    themeColor: "#1d4ed8",
    softBg: "#eff6ff",
    softBorder: "#bfdbfe",
    darkAccent: "#60a5fa",
    darkSoftBg: "#172554",
    darkSoftBorder: "#1e40af",
    summary: "Unified AI-powered reliability and incident-intelligence platform consolidating alerts, incidents, on-call schedules, runbooks, service dependencies, postmortems, SLOs, and reliability debt.",
    kpis: [
      { value: "80–90%", label: "Alert Noise Suppression" },
      { value: "40–60%", label: "MTTR Reduction" },
      { value: "< 15 min", label: "Auto-PIR First Draft" }
    ],
    canvas: {
      problem: [
        "<strong>Alert Storms & Tool Sprawl:</strong> Siloed monitors (Dynatrace, Splunk, Datadog, Prometheus, mainframe) fire thousands of symptom alerts per outage.",
        "<strong>Slow War-Room Triage:</strong> Engineers spend 60–75% of P1 duration correlating alerts, hunting tribal knowledge, and paging the wrong teams.",
        "<strong>Manual Postmortems & Repeat Outages:</strong> Timelines/PIRs are built manually days later; error budgets and recurring failure patterns go untracked."
      ],
      existingAlternatives: "Disconnected point tools: ServiceNow ITSM + PagerDuty/xMatters + Splunk/Datadog + Confluence runbooks + manual Excel/Jira SLO tracking + Teams/Zoom war rooms.",
      solution: [
        "<strong>Unified Ingestion & AI Correlation:</strong> Normalizes OTel/webhook alerts and clusters symptoms into one incident via temporal + topological correlation.",
        "<strong>Agentic Incident Copilot:</strong> Surfaces affected services, recent deploys, runbooks, and ranked next actions (human-in-the-loop).",
        "<strong>Auto-Timeline & PIR Engine:</strong> Captures bridge/chat actions in real time to draft structured postmortems & DORA Art. 19 reports.",
        "<strong>Reliability Hub:</strong> Live SLOs, error budgets, MTTR, and reliability-debt Jira tracking."
      ],
      keyMetrics: [
        "<strong>Alert Suppression:</strong> 80–90% raw alert compression.",
        "<strong>MTTR & MTTI:</strong> 40–60% faster resolution on P1/P2.",
        "<strong>PIR Turnaround:</strong> Days/weeks → &lt; 15 min draft.",
        "<strong>Repeat Outages:</strong> 30%+ drop via debt closure.",
        "<strong>Adoption:</strong> % Tier-0/1 services with live SLOs."
      ],
      uvpQuote: "“From Alert Chaos to Guided Resolution in Minutes.”",
      uvpPoints: [
        "One AI-driven command plane that cuts alert noise by 80–90%, pinpoints probable root cause with grounded next actions, auto-drafts audit-ready timelines/PIRs, and turns every outage into tracked reliability debt."
      ],
      highLevelConcept: "<em>“Air Traffic Control for Enterprise Reliability”</em> — PagerDuty + BigPanda + Backstage + Agentic SRE Copilot in one governed banking platform.",
      unfairAdvantage: [
        "<strong>Closed-Loop Enterprise Context:</strong> Owns proprietary incident history, internal runbooks, CI/CD events, and bank-specific topology.",
        "<strong>Compounding Memory:</strong> Every resolved outage improves GraphRAG correlation on internal failure modes—unreplicable by generic SaaS tools."
      ],
      channels: [
        "<strong>Backstage / IDP:</strong> Embedded service reliability scorecards.",
        "<strong>ChatOps (Teams / Slack):</strong> Bi-directional war-room triage bot.",
        "<strong>ServiceNow ITSM:</strong> Auto P1/P2 sync & MIM console.",
        "<strong>Executive Dashboards:</strong> CTO/CIO & DORA governance reviews."
      ],
      customerSegments: [
        "<strong>Primary:</strong> SREs, L2–L3 Production Support, Major Incident Managers (MIMs), Platform Engineering.",
        "<strong>Secondary:</strong> VP/Director Engineering Leads, CIO/CTO Operational Resilience Offices, Risk & Regulatory Audit (DORA/OCC)."
      ],
      earlyAdopters: "High-velocity Tier-0/Tier-1 digital banking & payments squads (Real-Time Payments, Core APIs, Mobile Banking) with the highest P1/P2 alert volume.",
      costStructure: [
        "<strong>Engineering Squads:</strong> 1–2 platform/SRE teams (6–10 FTEs) for connectors, correlation engine, UI, and ChatOps.",
        "<strong>Infrastructure & AI:</strong> Kafka event bus, observability/vector stores, private VPC LLM inference.",
        "<strong>Governance & Compliance:</strong> Model Risk Management (SR 11-7) validation, RBAC, PII/PCI log scrubbing, OTel onboarding."
      ],
      revenueStreams: [
        "<strong>Downtime Avoidance:</strong> Tier-1 banking outages cost <strong>$100K–$300K+/hr</strong>; 40–60% MTTR reduction saves millions annually.",
        "<strong>Toil Recovery:</strong> Automating L1/L2 triage & PIR drafting reclaims 20–30% SRE capacity (dropping ticket cost from ~$75–$85).",
        "<strong>Tool Consolidation & Compliance:</strong> Retires overlapping alerting licenses; automates EU DORA Art. 19 incident reporting timelines."
      ]
    }
  },
  {
    id: "case-2-nexus",
    code: "E4-02",
    shortTitle: "NEXUS (Dependency Intelligence)",
    title: "NEXUS — Enterprise Technology Dependency Intelligence",
    category: "Preventive & Knowledge Graph Plane",
    themeColor: "#0f766e",
    softBg: "#f0fdfa",
    softBorder: "#99f6e4",
    darkAccent: "#2dd4bf",
    darkSoftBg: "#134e4a",
    darkSoftBorder: "#115e59",
    summary: "Continuously updated enterprise technology knowledge graph that predicts exact blast radius—affected apps, APIs, stored procedures, batch jobs, business journeys, owners, and regression tests—before any change is made.",
    kpis: [
      { value: "60%", label: "Less Impact Analysis Effort" },
      { value: "30–50%", label: "Fewer Change Incidents" },
      { value: "DORA Art. 8/9", label: "Live Audit Lineage" }
    ],
    canvas: {
      problem: [
        "<strong>Change-Induced Outages:</strong> 60–80% of major unplanned IT outages stem from changes whose downstream impact was invisible.",
        "<strong>Broken, Stale CMDBs:</strong> 70–80% of enterprise CMDBs suffer manual drift across hybrid estates (Oracle DBs, PL/SQL, Autosys batch, microservices, vendors).",
        "<strong>Weeks of Manual Impact Analysis:</strong> Upgrades (e.g., Oracle DB) trigger slow spreadsheet/code-grep hunts that still miss shadow consumers."
      ],
      existingAlternatives: "Static ServiceNow CMDBs, outdated Visio/Lucidchart diagrams, manual CAB impact questionnaires, veteran tribal knowledge, and ad-hoc code grep.",
      solution: [
        "<strong>Multi-Signal Auto-Discovery:</strong> Ingests static (Git, PL/SQL AST, IaC, Autosys/Control-M) + runtime (OTel traces, API GW, Oracle AWR/logs, Kafka, eBPF) + CMDB/vendor maps.",
        "<strong>Living Knowledge Graph:</strong> Property graph (Neo4j/Neptune) with edge confidence scores (Observed vs. Declared vs. Inferred).",
        "<strong>Pre-Change Blast-Radius Simulator:</strong> Outputs impacted apps, APIs, stored procs, batch jobs, business journeys, owners & regression tests.",
        "<strong>CI/CD & CAB Gate:</strong> Auto-scores change risk and notifies downstream owners."
      ],
      keyMetrics: [
        "<strong>Impact Effort:</strong> 60% drop in person-hours/change.",
        "<strong>Change Incidents:</strong> 30–50% fewer change P1/P2s.",
        "<strong>Graph Freshness:</strong> &gt;90% confidence, &lt;24h staleness on Tier-0/1 assets.",
        "<strong>Precision / Recall:</strong> % actual impacts caught pre-change.",
        "<strong>CAB Cycle Time:</strong> Faster safe approvals."
      ],
      uvpQuote: "“Know the Exact Blast Radius Before You Touch Production.”",
      uvpPoints: [
        "A living, continuously reconciled Enterprise Technology Knowledge Graph that turns weeks of manual impact guesswork into seconds of deterministic + AI-assisted blast-radius, owner, and regression-test intelligence."
      ],
      highLevelConcept: "<em>“Google Maps + Crash Simulator for Enterprise Tech”</em> — a living digital twin spanning legacy Oracle/batch to cloud microservices & business journeys.",
      unfairAdvantage: [
        "<strong>Deep Hybrid-Estate Lineage:</strong> Commercial APMs see cloud microservices but miss Oracle stored procs, mainframe/Autosys batch, and business journeys.",
        "<strong>Self-Healing Network Effect:</strong> Embedded as a mandatory CAB/PR gate, teams fix stale ownership data to unblock releases."
      ],
      channels: [
        "<strong>ServiceNow Change Plugin:</strong> Live Blast-Radius & Risk tab inside every CR/CAB.",
        "<strong>Git / CI-CD PR Checks:</strong> Automated impact comments on schema/API PRs.",
        "<strong>Graph Explorer & GraphRAG Q&A:</strong> Natural-language what-if queries.",
        "<strong>DORA / Audit Export APIs:</strong> One-click ICT & vendor lineage reports."
      ],
      customerSegments: [
        "<strong>Primary:</strong> Change Advisory Boards (CAB), Release Managers, Enterprise Architects, DBAs & Infra Engineering (Oracle/Cloud/Middleware), QA Leads.",
        "<strong>Secondary:</strong> App & Business Process Owners, Third-Party Risk Management (TPRM), Regulatory Compliance (DORA Art. 8/9, OCC/Fed)."
      ],
      earlyAdopters: "Infrastructure & Core Banking modernization teams running high-risk upgrades (Oracle/DB2 migrations, EOL OS/middleware patching, cloud & payment-rail upgrades).",
      costStructure: [
        "<strong>Graph & Ingestion Engineering:</strong> Graph architects, SQL/Batch/Cloud/OTel connector engineers, ML/GraphRAG specialists.",
        "<strong>Graph Platform Infra:</strong> Enterprise graph DB (Neo4j / AWS Neptune / TigerGraph), Kafka/Flink streaming, static code-scan workers.",
        "<strong>Entity Resolution & Security:</strong> Canonical Asset ID reconciliation + Zero-Trust RBAC to protect sensitive enterprise topology."
      ],
      revenueStreams: [
        "<strong>60% Impact Analysis Effort Savings:</strong> Reclaims thousands of DBA, architect & developer hours per quarter across upgrades/patching.",
        "<strong>30–50% Fewer Change Outages:</strong> Eliminates blind CAB approvals—single prevented Tier-1 outage pays back Year-1 build cost.",
        "<strong>Targeted QA & DORA Compliance:</strong> Cuts blind full-regression testing; replaces manual compliance spreadsheets with defensible live lineage."
      ]
    }
  }
];
