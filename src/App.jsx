import React, { useState, useEffect, useRef } from "react";
import {
  Menu, X, ArrowRight, Server, Database, GitBranch, Terminal,
  Mail, Phone, Linkedin, ArrowUpRight, CheckCircle2, Circle,
  CornerDownRight, Sparkles,
} from "lucide-react";
import { SpeedInsights } from "@vercel/speed-insights/react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');
`;

const STYLES = `
:root{
  --bg:#0A0F1C;
  --bg-alt:#0D1424;
  --surface:#121B30;
  --surface-2:#16213A;
  --border:#232F4C;
  --border-soft:#1B2740;
  --text:#EAEEF7;
  --text-muted:#8E99B8;
  --text-dim:#5A6688;
  --amber:#FFB020;
  --amber-dim:#8A5D14;
  --teal:#2FD8A8;
  --teal-dim:#155943;
}
*{box-sizing:border-box;}
.vs-root{
  background:
    radial-gradient(680px 420px at 88% -6%, rgba(255,176,32,0.14), transparent 60%),
    radial-gradient(620px 460px at -8% 30%, rgba(47,216,168,0.12), transparent 60%),
    radial-gradient(900px 600px at 50% 110%, rgba(61,120,255,0.08), transparent 60%),
    var(--bg);
  color:var(--text);
  font-family:'Inter',sans-serif;
  min-height:100vh;
  width:100%;
  overflow-x:hidden;
  position:relative;
}
.vs-blob{
  position:absolute;
  border-radius:50%;
  filter:blur(90px);
  pointer-events:none;
  z-index:0;
  animation:drift 16s ease-in-out infinite alternate;
}
@keyframes drift{
  from{ transform:translate(0,0) scale(1); }
  to{ transform:translate(24px,-18px) scale(1.08); }
}
@media (prefers-reduced-motion:reduce){
  .vs-blob{ animation:none; }
}
.vs-mono{ font-family:'JetBrains Mono',monospace; }
.vs-display{ font-family:'Space Grotesk',sans-serif; }
.vs-container{
  max-width:1080px;
  margin:0 auto;
  padding:0 24px;
}
.vs-eyebrow{
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  letter-spacing:0.14em;
  text-transform:uppercase;
  color:var(--amber);
}
.vs-nav{
  position:sticky; top:0; z-index:50;
  background:rgba(10,15,28,0.6);
  backdrop-filter:blur(16px) saturate(140%);
  -webkit-backdrop-filter:blur(16px) saturate(140%);
  border-bottom:1px solid var(--border-soft);
  box-shadow:0 1px 0 rgba(255,255,255,0.03);
}
.vs-navlink{
  color:var(--text-muted);
  font-family:'JetBrains Mono',monospace;
  font-size:13px;
  text-decoration:none;
  transition:color .15s ease;
  background:none;
  border:none;
  cursor:pointer;
  padding:0;
}
.vs-navlink:hover{ color:var(--text); }
.vs-btn-primary{
  position:relative;
  overflow:hidden;
  background:linear-gradient(135deg,#FFC24D,#FFB020 55%,#E8940A);
  color:#231402;
  font-family:'JetBrains Mono',monospace;
  font-weight:600;
  font-size:13px;
  padding:11px 20px;
  border-radius:4px;
  border:none;
  cursor:pointer;
  display:inline-flex;
  align-items:center;
  gap:8px;
  box-shadow:0 1px 0 rgba(255,255,255,0.35) inset, 0 8px 24px -8px rgba(255,176,32,0.55);
  transition:transform .18s ease, box-shadow .18s ease;
}
.vs-btn-primary:hover{ transform:translateY(-2px); box-shadow:0 1px 0 rgba(255,255,255,0.4) inset, 0 12px 28px -8px rgba(255,176,32,0.7); }
.vs-btn-primary:active{ transform:translateY(0); }
.vs-btn-primary::after{
  content:"";
  position:absolute; top:0; left:-60%; width:40%; height:100%;
  background:linear-gradient(120deg, transparent, rgba(255,255,255,0.55), transparent);
  transform:skewX(-20deg);
  animation:sheen 3.2s ease-in-out infinite;
}
@keyframes sheen{
  0%{ left:-60%; }
  35%{ left:130%; }
  100%{ left:130%; }
}
.vs-btn-ghost{
  background:rgba(255,255,255,0.02);
  backdrop-filter:blur(6px);
  color:var(--text);
  font-family:'JetBrains Mono',monospace;
  font-weight:500;
  font-size:13px;
  padding:11px 20px;
  border-radius:4px;
  border:1px solid var(--border);
  cursor:pointer;
  display:inline-flex;
  align-items:center;
  gap:8px;
  transition:border-color .18s ease, background .18s ease, transform .18s ease, box-shadow .18s ease;
}
.vs-btn-ghost:hover{ border-color:var(--teal-dim); background:rgba(47,216,168,0.07); transform:translateY(-2px); box-shadow:0 8px 22px -10px rgba(47,216,168,0.35); }
.vs-panel{
  background:linear-gradient(160deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015));
  background-color:rgba(18,27,48,0.55);
  backdrop-filter:blur(18px) saturate(150%);
  -webkit-backdrop-filter:blur(18px) saturate(150%);
  border:1px solid rgba(255,255,255,0.08);
  border-radius:10px;
  box-shadow:0 1px 0 rgba(255,255,255,0.05) inset, 0 20px 40px -24px rgba(0,0,0,0.6);
  transition:transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.vs-panel-hover:hover{
  transform:translateY(-4px);
  border-color:rgba(255,176,32,0.35);
  box-shadow:0 1px 0 rgba(255,255,255,0.06) inset, 0 24px 48px -20px rgba(255,176,32,0.25);
}
.vs-tag{
  font-family:'JetBrains Mono',monospace;
  font-size:11.5px;
  color:var(--text-muted);
  background:rgba(255,255,255,0.03);
  border:1px solid var(--border);
  border-radius:4px;
  padding:4px 9px;
  white-space:nowrap;
  transition:border-color .15s ease, color .15s ease, background .15s ease;
}
.vs-tag:hover{ border-color:var(--amber-dim); color:var(--text); background:rgba(255,176,32,0.08); }
.vs-status-dot{
  width:7px; height:7px; border-radius:50%;
  background:var(--teal);
  box-shadow:0 0 0 3px rgba(47,216,168,0.15);
  animation:pulse 2s ease-in-out infinite;
}
@keyframes pulse{
  0%,100%{ opacity:1; }
  50%{ opacity:0.45; }
}
.vs-glow-panel{ animation:breathe 4s ease-in-out infinite; }
@keyframes breathe{
  0%,100%{ box-shadow:0 1px 0 rgba(255,255,255,0.05) inset, 0 20px 40px -24px rgba(0,0,0,0.6), 0 0 0px rgba(255,176,32,0); }
  50%{ box-shadow:0 1px 0 rgba(255,255,255,0.05) inset, 0 20px 44px -20px rgba(0,0,0,0.6), 0 0 36px -6px rgba(255,176,32,0.28); }
}
.vs-reveal{ opacity:0; transform:translateY(20px); transition:opacity .7s ease, transform .7s ease; }
.vs-reveal.vs-in{ opacity:1; transform:translateY(0); }
@media (prefers-reduced-motion:reduce){
  .vs-reveal{ opacity:1; transform:none; transition:none; }
  .vs-glow-panel{ animation:none; }
  .vs-status-dot{ animation:none; }
}
.vs-section{ padding:88px 0; border-bottom:1px solid var(--border-soft); position:relative; z-index:1; }
@media (max-width:720px){ .vs-section{ padding:56px 0; } }
.vs-fade-up{
  animation:fadeUp .7s ease both;
}
@keyframes fadeUp{
  from{ opacity:0; transform:translateY(14px); }
  to{ opacity:1; transform:translateY(0); }
}
.vs-timeline-line{
  position:absolute; left:5px; top:6px; bottom:0; width:1px;
  background:linear-gradient(to bottom, var(--border), transparent);
}
.vs-input, .vs-textarea{
  width:100%;
  background:var(--bg-alt);
  border:1px solid var(--border);
  border-radius:6px;
  color:var(--text);
  font-family:'Inter',sans-serif;
  font-size:14px;
  padding:11px 13px;
  outline:none;
  transition:border-color .15s ease;
}
.vs-input:focus, .vs-textarea:focus{ border-color:var(--amber); box-shadow:0 0 0 3px rgba(255,176,32,0.14); }
.vs-input::placeholder, .vs-textarea::placeholder{ color:var(--text-dim); }
a.vs-plain{ color:inherit; text-decoration:none; }
.vs-focusable:focus-visible{ outline:2px solid var(--amber); outline-offset:2px; }
</style>`;

function useCountUp(target, durationMs, start) {
  const [value, setValue] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => raf.current && cancelAnimationFrame(raf.current);
  }, [start, target, durationMs]);
  return value;
}

function useOnScreen(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const visible = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={`vs-reveal${visible ? " vs-in" : ""}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms", ...style }}
    >
      {children}
    </div>
  );
}

const NAV_ITEMS = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NetworkBackdrop() {
  const nodes = [
    [60, 60], [220, 40], [370, 110], [500, 50], [640, 130],
    [120, 200], [300, 240], [470, 220], [610, 260], [40, 300],
  ];
  const edges = [[0,1],[1,2],[2,3],[3,4],[0,5],[1,5],[5,6],[2,6],[6,7],[3,7],[7,8],[4,8],[5,9],[6,9]];
  return (
    <svg
      viewBox="0 0 680 340"
      style={{ position: "absolute", top: 0, right: 0, width: "56%", maxWidth: 640, opacity: 0.16, pointerEvents: "none" }}
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#3DDC97" strokeWidth="1" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.5} fill={i % 3 === 0 ? "#FFB020" : "#2FD8A8"} />
      ))}
    </svg>
  );
}

function StatCard({ label, value, mono = true }) {
  return (
    <div style={{ padding: "14px 16px", borderTop: "1px solid var(--border-soft)" }}>
      <div className="vs-mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: "var(--text-dim)", textTransform: "uppercase", marginBottom: 6 }}>
        {label}
      </div>
      <div className={mono ? "vs-mono" : "vs-display"} style={{ fontSize: 21, fontWeight: 600, color: "var(--text)" }}>
        {value}
      </div>
    </div>
  );
}

function StatusPanel() {
  const ref = useRef(null);
  const visible = useOnScreen(ref);
  const years = useCountUp(5, 1100, visible);

  return (
    <div ref={ref} className="vs-panel vs-glow-panel vs-fade-up" style={{ width: "100%", maxWidth: 340, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
        <span className="vs-mono" style={{ fontSize: 11.5, color: "var(--text-muted)" }}>engineer.status</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className="vs-status-dot" />
          <span className="vs-mono" style={{ fontSize: 11, color: "var(--teal)" }}>ACTIVE</span>
        </div>
      </div>
      <StatCard label="Years in production" value={`${years}+`} />
      <StatCard label="In production since" value="2021" />
      <StatCard label="Java versions shipped" value="8 → 21" />
      <StatCard label="Primary domain" value="Banking & finance" />
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="vs-section" style={{ borderBottom: "1px solid var(--border-soft)", position: "relative", paddingTop: 64 }}>
      <NetworkBackdrop />
      <div className="vs-container" style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 48, alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 480px", minWidth: 280 }} className="vs-fade-up">
          <div className="vs-eyebrow" style={{ marginBottom: 18 }}>senior backend engineer · java / spring boot / microservices</div>
          <h1 className="vs-display" style={{ fontSize: "clamp(34px,5vw,54px)", lineHeight: 1.08, fontWeight: 700, margin: "0 0 20px", letterSpacing: "-0.01em" }}>
            Backend systems that<br />survive production.
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-muted)", maxWidth: 480, margin: "0 0 32px" }}>
            I'm Vijay Shinde, a senior Java engineer who builds and ships microservices and APIs for banking and enterprise platforms — five years of writing code that has to work when it's on call.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="vs-btn-primary vs-focusable" onClick={() => scrollTo("projects")}>
              See the work <ArrowRight size={15} />
            </button>
            <button className="vs-btn-ghost vs-focusable" onClick={() => scrollTo("contact")}>
              Start a project
            </button>
          </div>
        </div>
        <div style={{ flex: "0 1 340px", minWidth: 280, display: "flex", justifyContent: "flex-end" }}>
          <StatusPanel />
        </div>
      </div>
    </section>
  );
}

function About() {
  const stack = ["Java 8/11/17/21", "Spring Boot", "Kafka", "Microservices", "Azure / AKS", "Kubernetes", "Terraform"];
  return (
    <section id="about" className="vs-section">
      <div className="vs-container" style={{ display: "flex", gap: 56, flexWrap: "wrap" }}>
        <div style={{ flex: "0 0 160px" }}>
          <div className="vs-eyebrow">about</div>
        </div>
        <Reveal style={{ flex: "1 1 500px", minWidth: 280 }}>
          <p style={{ fontSize: 18, lineHeight: 1.75, color: "var(--text)", margin: "0 0 20px", maxWidth: 640 }}>
            I design and build backend services for banking and enterprise platforms — REST APIs, event-driven microservices, and the release and production-support processes that keep them running. My work spans application modernization (Java 8 to 21), cloud-native delivery on Azure and Kubernetes, and Kafka-based systems that move data reliably between services.
          </p>
          <p style={{ fontSize: 18, lineHeight: 1.75, color: "var(--text-muted)", margin: "0 0 28px", maxWidth: 640 }}>
            Most of my career has been spent on systems where downtime has a dollar cost — customer onboarding, account servicing, and transaction processing at HSBC and enterprise licensing platforms at KPIT. I bring that same standard of reliability to freelance and consulting work.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {stack.map((s) => <span key={s} className="vs-tag">{s}</span>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const EXPERIENCE = [
  {
    range: "Jan 2026 — Present",
    company: "HSBC",
    role: "Senior Software Engineer",
    tag: "Banking",
    bullets: [
      "Build backend services and secure REST APIs for digital banking platforms using Java 8/11/17/21 and Spring Boot microservices.",
      "Own production support end-to-end: incident resolution, root cause analysis, and performance tuning for customer-facing services.",
      "Run release management from deployment planning through post-release verification.",
      "Partner with architects, QA, and DevOps in Agile delivery, contributing to CI/CD and secure coding standards.",
    ],
  },
  {
    range: "Jan 2024 — Nov 2025",
    company: "KPIT Technologies",
    role: "Senior Engineer",
    tag: "Enterprise",
    bullets: [
      "Led the Java 8 → 17 migration across enterprise applications, improving performance, security compliance, and maintainability.",
      "Designed Spring Boot microservices and REST APIs powering digital transformation initiatives.",
      "Built Kafka-based event-driven integrations for real-time, asynchronous processing across distributed systems.",
      "Automated build and release pipelines with Jenkins, Docker, Kubernetes, and Azure.",
    ],
  },
  {
    range: "Jan 2023 — Dec 2023",
    company: "KPIT Technologies",
    role: "Software Engineer",
    tag: "Enterprise",
    bullets: [
      "Built backend services and REST APIs with Java, Spring Boot, Hibernate, and JPA.",
      "Modernized legacy applications toward microservices and cloud-ready deployment.",
      "Integrated third-party systems through secure API communication.",
      "Wrote unit and integration tests with JUnit and Mockito.",
    ],
  },
  {
    range: "May 2021 — Dec 2022",
    company: "KPIT Technologies",
    role: "Trainee Engineer",
    tag: "Enterprise",
    bullets: [
      "Supported enterprise Java applications: bug fixes, enhancements, and production issue investigation.",
      "Built foundations in Core Java, Spring, SQL, Git, and Agile practice.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="vs-section">
      <div className="vs-container">
        <div className="vs-eyebrow" style={{ marginBottom: 36 }}>experience</div>
        <div style={{ position: "relative", paddingLeft: 24 }}>
          <div className="vs-timeline-line" />
          {EXPERIENCE.map((job, i) => (
            <Reveal key={i} delay={i * 80} style={{ position: "relative", marginBottom: i === EXPERIENCE.length - 1 ? 0 : 40 }}>
              <div style={{ position: "absolute", left: -24, top: 6, width: 11, height: 11, borderRadius: "50%", background: i === 0 ? "var(--amber)" : "var(--surface-2)", border: "1px solid " + (i === 0 ? "var(--amber)" : "var(--border)"), boxShadow: i === 0 ? "0 0 12px rgba(255,176,32,0.6)" : "none" }} />
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px", marginBottom: 10 }}>
                <span className="vs-mono" style={{ fontSize: 12.5, color: "var(--text-dim)" }}>{job.range}</span>
                <span className="vs-tag" style={{ fontSize: 10.5, padding: "2px 7px", color: "var(--teal)", borderColor: "var(--teal-dim)" }}>{job.tag}</span>
              </div>
              <h3 className="vs-display" style={{ fontSize: 20, fontWeight: 600, margin: "0 0 3px" }}>{job.role}</h3>
              <div style={{ fontSize: 14.5, color: "var(--text-muted)", marginBottom: 14 }}>{job.company}</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 9, maxWidth: 640 }}>
                {job.bullets.map((b, j) => (
                  <li key={j} style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--text-muted)", display: "flex", gap: 10 }}>
                    <span style={{ color: "var(--text-dim)", flexShrink: 0 }}>—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    name: "first-direct-banking-platform",
    org: "HSBC",
    status: "PRODUCTION",
    desc: "Business-critical microservices for customer onboarding, account servicing, and transaction processing, with secure REST APIs connecting core banking systems to customer-facing applications.",
    tech: ["Java 21", "Spring Boot", "Microservices", "Kafka", "Azure", "Kubernetes"],
    icon: Server,
  },
  {
    name: "ai-modernization-platform",
    org: "Internal platform",
    status: "SHIPPED",
    desc: "A platform that migrates legacy Java applications to Java 21 and Spring Boot 3, using AI-assisted refactoring and Terraform-driven infrastructure to cut manual migration effort.",
    tech: ["Java 21", "Spring Boot 3", "OpenAI", "GitHub Copilot", "Terraform", "Azure"],
    icon: Terminal,
  },
  {
    name: "license-management-system",
    org: "Enterprise platform",
    status: "PRODUCTION",
    desc: "Microservices for licensing, subscriptions, and customer entitlements, with Kafka event-driven flows and Jenkins/Docker/Kubernetes deployment automation.",
    tech: ["Java", "Spring Boot", "Kafka", "Azure", "Docker", "Kubernetes"],
    icon: Database,
  },
  {
    name: "rag-knowledge-assistant",
    org: "AI / R&D project",
    status: "SHIPPED",
    desc: "A retrieval-augmented assistant that answers questions over internal documentation, pairing an LLM API with a vector database for semantic search and grounded, cited responses.",
    tech: ["LLM APIs", "RAG", "Vector DB", "Java", "Spring Boot"],
    icon: Sparkles,
  },
];

function ProjectCard({ p }) {
  const Icon = p.icon;
  return (
    <div className="vs-panel vs-panel-hover" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ width: 34, height: 34, borderRadius: 6, background: "var(--bg-alt)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={16} color="var(--amber)" />
        </div>
        <span className="vs-mono" style={{ fontSize: 10.5, color: p.status === "PRODUCTION" ? "var(--teal)" : "var(--amber)", letterSpacing: "0.06em" }}>
          ● {p.status}
        </span>
      </div>
      <div>
        <div className="vs-mono" style={{ fontSize: 14.5, fontWeight: 600, color: "var(--text)", marginBottom: 3, wordBreak: "break-word" }}>{p.name}</div>
        <div style={{ fontSize: 12.5, color: "var(--text-dim)" }}>{p.org}</div>
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text-muted)", margin: 0, flexGrow: 1 }}>{p.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {p.tech.map((t) => <span key={t} className="vs-tag" style={{ fontSize: 10.5, padding: "3px 7px" }}>{t}</span>)}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="vs-section">
      <div className="vs-container">
        <div className="vs-eyebrow" style={{ marginBottom: 12 }}>projects</div>
        <h2 className="vs-display" style={{ fontSize: 28, fontWeight: 600, margin: "0 0 32px" }}>Systems in production</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}><ProjectCard p={p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILL_GROUPS = [
  { title: "Languages & core", items: ["Java 8 / 11 / 17 / 21", "Spring Boot", "Spring Security", "Hibernate", "JPA"] },
  { title: "Architecture & APIs", items: ["Microservices", "REST APIs", "System design", "Swagger", "Postman"] },
  { title: "Cloud & DevOps", items: ["Azure", "AKS", "Docker", "Kubernetes", "Terraform", "Jenkins", "CI/CD"] },
  { title: "Data & messaging", items: ["Kafka", "MySQL", "SQL Server", "PostgreSQL"] },
  { title: "Quality & practice", items: ["JUnit", "Mockito", "SonarQube", "Git", "Agile", "Production support"] },
];

const CORE_COMPETENCIES = [
  { label: "API design", detail: "REST & gRPC" },
  { label: "Auth", detail: "OAuth2, JWT, OpenID, passkeys" },
  { label: "Databases", detail: "SQL, NoSQL, sharding, indexing" },
  { label: "Caching", detail: "Redis, CDN, edge strategies" },
  { label: "Event-driven systems", detail: "Kafka, Pulsar, streaming" },
  { label: "Concurrency & async", detail: "reactive, structured concurrency" },
  { label: "Distributed systems", detail: "microservices, service mesh" },
  { label: "Security", detail: "HTTPS, encryption, zero trust, OWASP" },
  { label: "Observability", detail: "logs, tracing, metrics, OTel" },
  { label: "Cloud & deployment", detail: "Docker, K8s, serverless" },
  { label: "Infrastructure as code", detail: "Terraform, Pulumi" },
  { label: "CI/CD", detail: "pipelines, GitOps, rollouts" },
  { label: "API gateways", detail: "rate limiting, routing, versioning" },
  { label: "Testing", detail: "unit, integration, contract testing" },
  { label: "AI integration", detail: "LLM APIs, vector DBs, RAG" },
];

function Skills() {
  return (
    <section id="skills" className="vs-section">
      <div className="vs-container">
        <div className="vs-eyebrow" style={{ marginBottom: 32 }}>skills</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "28px 32px", marginBottom: 52 }}>
          {SKILL_GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 70}>
              <h3 className="vs-mono" style={{ fontSize: 12.5, color: "var(--text-dim)", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 14px", fontWeight: 500 }}>
                {g.title}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {g.items.map((it) => (
                  <div key={it} style={{ fontSize: 14.5, color: "var(--text)", display: "flex", alignItems: "center", gap: 9 }}>
                    <Circle size={5} fill="var(--amber)" color="var(--amber)" style={{ animation: "pulse 2.4s ease-in-out infinite" }} />
                    {it}
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="vs-mono" style={{ fontSize: 12.5, color: "var(--text-dim)", letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 20px", fontWeight: 500 }}>
            Core competencies
          </h3>
        </Reveal>
        <div className="vs-panel" style={{ padding: "8px 24px" }}>
          {CORE_COMPETENCIES.map((c, i) => (
            <Reveal key={c.label} delay={i * 30}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 12,
                  padding: "13px 0",
                  borderBottom: i === CORE_COMPETENCIES.length - 1 ? "none" : "1px solid var(--border-soft)",
                  flexWrap: "wrap",
                }}
              >
                <CornerDownRight size={15} color="var(--teal)" style={{ flexShrink: 0, transform: "translateY(2px)" }} />
                <span style={{ fontSize: 15, color: "var(--text)", fontWeight: 500 }}>{c.label}</span>
                <span style={{ fontSize: 14, color: "var(--text-muted)" }}>— {c.detail}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", project: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your name.";
    if (!form.email.trim() || !form.email.includes("@")) nextErrors.email = "Enter a valid email.";
    if (!form.message.trim()) nextErrors.message = "Add a short project description.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(true);
  };

  const jsonPreview = JSON.stringify(
    { name: form.name || "", email: form.email || "", project: form.project || "", message: form.message || "" },
    null,
    2
  );

  return (
    <section id="contact" className="vs-section" style={{ borderBottom: "none" }}>
      <div className="vs-container">
        <div className="vs-eyebrow" style={{ marginBottom: 12 }}>contact</div>
        <h2 className="vs-display" style={{ fontSize: 28, fontWeight: 600, margin: "0 0 12px" }}>Have a backend to build?</h2>
        <p style={{ fontSize: 15, color: "var(--text-muted)", margin: "0 0 36px", maxWidth: 520 }}>
          Tell me about the project and I'll get back to you within a couple of days.
        </p>

        <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
          <div className="vs-panel vs-glow-panel" style={{ flex: "1 1 380px", minWidth: 280, padding: 24 }}>
            <div className="vs-mono" style={{ fontSize: 12, color: "var(--teal)", marginBottom: 20 }}>POST /contact</div>
            {sent ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start", padding: "24px 0" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={18} color="var(--teal)" />
                  <span className="vs-mono" style={{ fontSize: 13, color: "var(--teal)" }}>200 OK</span>
                </div>
                <p style={{ fontSize: 14.5, color: "var(--text-muted)", margin: 0 }}>
                  Message received. I'll reply at {form.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }} noValidate>
                <div>
                  <input className="vs-input vs-focusable" placeholder="Your name" value={form.name} onChange={update("name")} aria-label="Your name" />
                  {errors.name && <div style={{ fontSize: 12.5, color: "#F0997B", marginTop: 5 }}>{errors.name}</div>}
                </div>
                <div>
                  <input className="vs-input vs-focusable" placeholder="you@company.com" value={form.email} onChange={update("email")} aria-label="Email" />
                  {errors.email && <div style={{ fontSize: 12.5, color: "#F0997B", marginTop: 5 }}>{errors.email}</div>}
                </div>
                <input className="vs-input vs-focusable" placeholder="Project type (e.g. API migration)" value={form.project} onChange={update("project")} aria-label="Project type" />
                <div>
                  <textarea className="vs-textarea vs-focusable" placeholder="What are you building?" rows={4} value={form.message} onChange={update("message")} aria-label="Message" />
                  {errors.message && <div style={{ fontSize: 12.5, color: "#F0997B", marginTop: 5 }}>{errors.message}</div>}
                </div>
                <button type="submit" className="vs-btn-primary vs-focusable" style={{ justifyContent: "center", marginTop: 6 }}>
                  Send request <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>

          <div style={{ flex: "1 1 280px", minWidth: 260, display: "flex", flexDirection: "column", gap: 18 }}>
            <pre className="vs-panel vs-mono" style={{ fontSize: 12, lineHeight: 1.7, color: "var(--text-muted)", padding: 18, margin: 0, overflowX: "auto" }}>
{jsonPreview}
            </pre>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a className="vs-plain vs-focusable" href="mailto:vijay.shinde.dev@gmail.com" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-muted)" }}>
                <Mail size={15} color="var(--amber)" /> vijay.shinde.dev@gmail.com
              </a>
              <a className="vs-plain vs-focusable" href="tel:+919823194905" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-muted)" }}>
                <Phone size={15} color="var(--amber)" /> +91 98231 94905
              </a>
              <a className="vs-plain vs-focusable" href="#" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-muted)" }}>
                <Linkedin size={15} color="var(--amber)" /> LinkedIn <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "28px 0 40px" }}>
      <div className="vs-container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <span className="vs-mono" style={{ fontSize: 12, color: "var(--text-dim)" }}>© {new Date().getFullYear()} Vijay Shinde</span>
        <span className="vs-mono" style={{ fontSize: 12, color: "var(--text-dim)" }}>Built with Java-grade reliability in mind</span>
      </div>
    </footer>
  );
}

export default function BioSite() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="vs-root">
      <style>{FONTS}{STYLES}</style>

      <div className="vs-blob" style={{ width: 420, height: 420, top: -140, right: -100, background: "rgba(255,176,32,0.10)" }} />
      <div className="vs-blob" style={{ width: 380, height: 380, top: 640, left: -140, background: "rgba(47,216,168,0.09)", animationDelay: "3s" }} />
      <div className="vs-blob" style={{ width: 460, height: 460, bottom: -180, right: -160, background: "rgba(61,120,255,0.07)", animationDelay: "6s" }} />

      <nav className="vs-nav">
        <div className="vs-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <button className="vs-navlink vs-focusable" onClick={() => scrollTo("hero")} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <GitBranch size={15} color="var(--amber)" />
            <span className="vs-display" style={{ color: "var(--text)", fontWeight: 600, fontSize: 15 }}>vijay.shinde</span>
          </button>

          <div style={{ display: "flex", gap: 28 }} className="vs-nav-desktop">
            {NAV_ITEMS.map((n) => (
              <button key={n.id} className="vs-navlink vs-focusable" onClick={() => scrollTo(n.id)}>{n.label}</button>
            ))}
          </div>

          <button
            className="vs-focusable"
            style={{ background: "none", border: "none", color: "var(--text)", cursor: "pointer", display: "none" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            id="vs-menu-btn"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <style>{`
          @media (max-width:720px){
            .vs-nav-desktop{ display:none !important; }
            #vs-menu-btn{ display:block !important; }
          }
        `}</style>
        {menuOpen && (
          <div className="vs-container" style={{ display: "flex", flexDirection: "column", gap: 16, paddingBottom: 20 }}>
            {NAV_ITEMS.map((n) => (
              <button key={n.id} className="vs-navlink vs-focusable" onClick={() => { scrollTo(n.id); setMenuOpen(false); }}>{n.label}</button>
            ))}
          </div>
        )}
      </nav>

      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
      <SpeedInsights />
    </div>
  );
}
