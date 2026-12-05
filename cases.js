// E4 Enterprise Innovation — Lean Canvas & Deep-Dive Registry
// Append new E4 cases to this array to automatically render their Lean Canvas + Deep-Dive Details in index.html.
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
    },
    details: {
      scenarioTitle: "Real-World Walkthrough: Tier-0 Real-Time Payments Latency Spike",
      walkthrough: [
        { step: "01 • Alert Compression", title: "140 Alerts → 1 Incident", desc: "Dynatrace, Splunk, and K8s fire 140 alerts across 9 microservices. GRCC correlates them via topology + timestamps into a single P1 incident in <10 seconds." },
        { step: "02 • Root-Cause Ranking", title: "Topology + Deploy Diff", desc: "GraphRAG cross-checks NEXUS topology + recent CI/CD releases and flags a connection-pool config change deployed 18 minutes ago on the Ledger Auth API (92% confidence)." },
        { step: "03 • Guided Remediation", title: "Human-in-the-Loop Runbook", desc: "War-room bot pages the exact on-call owner, surfaces the verified rollback runbook, and executes rollback upon MIM one-click approval." },
        { step: "04 • Auto-PIR & Debt", title: "Audit-Ready Postmortem", desc: "Within 10 minutes of recovery, GRCC drafts the full incident timeline, DORA Art. 19 notice, and creates a tracked Jira reliability-debt ticket to add a canary gate." }
      ],
      architecture: [
        { layer: "Telemetry & Event Ingestion", tech: "OpenTelemetry (OTLP), Kafka Event Bus, Dynatrace/Splunk/Prometheus Webhooks", strategy: "Keep & Normalize (Zero Rip-and-Replace)" },
        { layer: "Ownership & Catalog Plane", tech: "Spotify Backstage IDP + ServiceNow CMDB / CSDM", strategy: "Shift-Left Mandatory Metadata" },
        { layer: "AI Correlation & Copilot", tech: "GraphRAG + Private VPC LLM + Deterministic Topology Traversal", strategy: "Build Custom Governed Layer" },
        { layer: "Response & Governance", tech: "MS Teams / Slack ChatOps, ServiceNow MIM, SLO & Error Budget Engine", strategy: "Bi-Directional Automation" }
      ],
      compliance: [
        "<strong>EU DORA Article 19:</strong> Automated real-time incident timelines directly support strict initial (within hours), intermediate, and final major ICT incident reporting.",
        "<strong>US OCC / Fed Operational Resilience:</strong> Continuous SLO, MTTR, and error-budget telemetry proves adherence to impact tolerances for critical operations.",
        "<strong>SR 11-7 Model Risk Management:</strong> Strict citation-backed AI recommendations with mandatory human-in-the-loop sign-off for any production state change."
      ],
      roadmap: [
        { phase: "Days 1–30", title: "Ingestion & Normalization", desc: "Connect top 3 monitoring tools + ServiceNow ITSM + Backstage ownership for 1 Tier-0 pilot domain (Payments)." },
        { phase: "Days 31–60", title: "AI Correlation & ChatOps", desc: "Launch temporal/topological alert clustering and Teams war-room bot with runbook retrieval." },
        { phase: "Days 61–90", title: "Auto-PIR & SLO Governance", desc: "Enable automated postmortem drafting, error-budget dashboards, and measure baseline vs. pilot MTTR reduction." }
      ],
      risks: [
        { risk: "AI Hallucinations in P1 War Rooms", mitigation: "Enforce strict GraphRAG grounding with clickable log/trace citations and zero autonomous prod execution without human approval." },
        { risk: "Poor RCA Without Clean Topology", mitigation: "Pair GRCC directly with NEXUS (E4-02) live dependency edges rather than relying on stale manual CMDBs." },
        { risk: "Alert Fatigue During Migration", mitigation: "Run GRCC in shadow mode for 2 weeks to tune correlation precision before switching primary paging." }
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
    },
    details: {
      scenarioTitle: "Real-World Walkthrough: Planned Oracle Database (19c → 23ai) Upgrade",
      walkthrough: [
        { step: "01 • Static & Catalog Scan", title: "Schema & Code Lineage", desc: "Parses Oracle DBA_DEPENDENCIES, PL/SQL packages, views, triggers, DB links, and Git JDBC/ORM configs to map Schema → Stored Procedures → Microservices/APIs." },
        { step: "02 • Batch & ETL Tracing", title: "Hidden Batch Consumers", desc: "Ingests Autosys/Control-M schedules and ETL pipelines (Informatica/Spark) to catch nightly settlement & regulatory reporting jobs hitting the cluster." },
        { step: "03 • Runtime Verification", title: "Shadow Traffic & Weights", desc: "Cross-checks Oracle AWR/audit session logs, OpenTelemetry traces, and API Gateway metrics (30–90 days) to catch undocumented consumers and peak TPS windows." },
        { step: "04 • Actionable Output", title: "Journeys, Owners & QA", desc: "Outputs impacted Business Journeys (e.g., Wire Settlement, Card Auth), responsible squads (Backstage/CMDB), and auto-recommended regression test suites." }
      ],
      architecture: [
        { layer: "Static & Legacy Collectors", tech: "Git AST / PL-SQL Parsers, Terraform/IaC, Autosys/Control-M, Oracle Catalog", strategy: "Build Custom Banking Parsers" },
        { layer: "Runtime & Traffic Signals", tech: "OpenTelemetry Traces, API Gateway Logs, Oracle AWR, Kafka Consumer Groups, eBPF", strategy: "Continuous Streaming Ingestion" },
        { layer: "Knowledge Graph Core", tech: "Neo4j / AWS Neptune / TigerGraph + Canonical Asset ID (CSI) Resolution", strategy: "Core Enterprise IP (Confidence-Scored Edges)" },
        { layer: "Change & Audit Gates", tech: "ServiceNow CAB Plugin, Git PR Impact Bot, GraphRAG Q&A, DORA Export API", strategy: "Shift-Left Embedded Workflows" }
      ],
      compliance: [
        "<strong>EU DORA Article 8 (ICT Asset Mapping):</strong> Replaces static, regulator-penalized spreadsheet Registers of Information with a living, continuously reconciled asset & vendor graph.",
        "<strong>EU DORA Article 9 (Change & Patch Control):</strong> Provides verifiable pre-change blast-radius evidence on Critical or Important Functions (CIFs) prior to CAB sign-off.",
        "<strong>Third-Party & Concentration Risk:</strong> Traces external vendor APIs and cloud dependencies directly to customer-facing banking journeys."
      ],
      roadmap: [
        { phase: "Days 1–30", title: "Scoped Domain Graph", desc: "Ingest Oracle DB catalog, Git repos, and OTel traces for 1 upcoming Oracle upgrade cluster + top 20 Tier-0 apps." },
        { phase: "Days 31–60", title: "Blast-Radius & QA Mapper", desc: "Add Autosys batch lineage, Business Journey mapping, and automated regression-suite recommender." },
        { phase: "Days 61–90", title: "CAB & PR Gate Pilot", desc: "Embed NEXUS Risk Score inside ServiceNow Change Requests; benchmark effort savings (target 60%) vs. manual CAB prep." }
      ],
      risks: [
        { risk: "Boiling the Ocean (5,000+ Apps on Day 1)", mitigation: "Start with 1 high-risk Oracle/Payments domain and expand domain-by-domain with measurable ROI every 90 days." },
        { risk: "Entity Resolution Mismatches", mitigation: "Anchor every node to a Canonical Asset ID (AppID/CSI) enforced via Backstage & CI/CD pipelines with confidence scoring." },
        { risk: "Security Exposure of Master Blueprint", mitigation: "Deploy inside private VPC with Zero-Trust RBAC, query audit logging, and automated credential/PII scrubbing." }
      ]
    }
  }
];
