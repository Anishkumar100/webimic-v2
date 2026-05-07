import { useState } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, Download, ExternalLink, Copy, Check, Star,
  Globe, Clock, TrendingUp, Layers, Code, FileText, Palette
} from "lucide-react";
import { useScanStore } from "@/stores/useScanStore";

import heroBrowserSketch from "@assets/hero-browser-sketch_1778192448871.jpeg";
import step1Img          from "@assets/step1-submit-url_1778192448870.jpeg";
import step3Img          from "@assets/step3-generate-docs_1778192448870.jpeg";
import featurePdf        from "@assets/feature-pdf-spread_1778192448871.jpeg";
import featureTokensVid  from "@assets/feature-tokens_1778192448873.mp4";

const timeAgo = (iso) => {
  const s = Math.round((Date.now() - new Date(iso)) / 1000);
  if (s < 3600) return `${Math.round(s/60)}m ago`;
  if (s < 86400) return `${Math.round(s/3600)}h ago`;
  return `${Math.round(s/86400)}d ago`;
};

function CopyToken({ value, children }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return (
    <button onClick={copy} className="group flex flex-col items-center gap-2">
      {children}
      <div className="flex items-center gap-1">
        <span className="text-[9px] text-muted-foreground font-mono">{value}</span>
        {copied ? <Check size={8} className="text-green-400" /> : <Copy size={8} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />}
      </div>
    </button>
  );
}

function ScoreRing({ score }) {
  const r = 28; const c = 2 * Math.PI * r;
  const color = score >= 90 ? "hsl(142 71% 45%)" : "hsl(var(--primary))";
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg width="64" height="64" className="-rotate-90 absolute">
        <circle cx="32" cy="32" r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth="4" />
        <motion.circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="4"
          strokeLinecap="round" strokeDasharray={c}
          initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c - (score/100)*c }}
          transition={{ duration: 1, ease: "easeOut" }} />
      </svg>
      <div className="text-center z-10">
        <span className="text-sm font-bold text-foreground block">{score}</span>
        <span className="text-[8px] text-muted-foreground">score</span>
      </div>
    </div>
  );
}

const typographyRows = [
  { element: "Display", size: "72px", weight: "900", lh: "1.0", sample: "The quick brown" },
  { element: "H1",      size: "48px", weight: "700", lh: "1.1", sample: "Page headline" },
  { element: "H2",      size: "32px", weight: "600", lh: "1.2", sample: "Section title" },
  { element: "H3",      size: "24px", weight: "600", lh: "1.3", sample: "Card heading" },
  { element: "Body",    size: "16px", weight: "400", lh: "1.5", sample: "Body text reads like this" },
  { element: "Small",   size: "14px", weight: "400", lh: "1.5", sample: "Secondary information" },
  { element: "Caption", size: "12px", weight: "400", lh: "1.4", sample: "Captions and labels" },
];

const spacingTokens = [
  { name: "xs",  px: "4px",  rem: "0.25rem" },
  { name: "sm",  px: "8px",  rem: "0.5rem" },
  { name: "md",  px: "16px", rem: "1rem" },
  { name: "lg",  px: "24px", rem: "1.5rem" },
  { name: "xl",  px: "32px", rem: "2rem" },
  { name: "2xl", px: "48px", rem: "3rem" },
  { name: "3xl", px: "64px", rem: "4rem" },
];

export default function ProjectView() {
  const [, params] = useRoute("/dashboard/project/:id");
  const { projects } = useScanStore();
  const project = projects.find(p => p.id === params?.id) ?? projects[0];
  const [activeTab, setActiveTab] = useState("overview");

  if (!project) return (
    <div className="p-6 text-center">
      <p className="text-muted-foreground mb-4">Project not found.</p>
      <Link href="/dashboard/projects"><button className="text-primary text-sm hover:underline">Back to projects</button></Link>
    </div>
  );

  const tabs = [
    { id: "overview",    label: "Overview",    icon: Globe },
    { id: "colors",      label: "Colors",      icon: Palette },
    { id: "typography",  label: "Typography",  icon: FileText },
    { id: "spacing",     label: "Spacing",     icon: Layers },
    { id: "tokens",      label: "Token Code",  icon: Code },
  ];

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
        <Link href="/dashboard/projects">
          <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all self-start">
            <ArrowLeft size={16} />
          </button>
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-1">
            <h1 className="text-xl font-semibold text-foreground">{project.name}</h1>
            <span className="px-2 py-0.5 text-xs font-semibold text-green-400 bg-green-400/10 rounded-full self-start sm:self-auto">
              Completed
            </span>
          </div>
          <a href={project.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
            <Globe size={10} /> {project.url} <ExternalLink size={9} />
          </a>
        </div>
        <div className="flex items-center gap-3">
          <ScoreRing score={project.score} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center gap-1.5 px-3 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-medium glow-primary">
            <Download size={12} /> Export PDF
          </motion.button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted/30 rounded-xl mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0 ${
              activeTab === tab.id ? "bg-card text-foreground border border-border shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}>
            <tab.icon size={12} /> {tab.label}
          </button>
        ))}
      </div>

      <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}>
        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-5">
            {/* Meta stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Colors found",    value: project.colorTokens?.length ?? 0, icon: Palette },
                { label: "Type styles",     value: typographyRows.length,            icon: FileText },
                { label: "Spacing tokens",  value: spacingTokens.length,             icon: Layers },
                { label: "Scan time",       value: "28s",                            icon: Clock },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-card border border-border rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                    <item.icon size={13} className="text-muted-foreground" />
                  </div>
                  <p className="text-xl font-bold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Site screenshots grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-card border border-border rounded-2xl">
                <h3 className="text-xs font-semibold text-foreground mb-3">Homepage capture</h3>
                <div className="rounded-xl overflow-hidden border border-border">
                  <img src={project.thumbnail ?? heroBrowserSketch} alt="Site thumbnail" className="w-full h-auto" />
                </div>
              </div>
              <div className="p-4 bg-card border border-border rounded-2xl">
                <h3 className="text-xs font-semibold text-foreground mb-3">Design interface sketch</h3>
                <div className="rounded-xl overflow-hidden border border-border">
                  <img src={heroBrowserSketch} alt="Design sketch" className="w-full h-auto" />
                </div>
              </div>
            </div>

            {/* Scan process images */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 bg-card border border-border rounded-2xl">
                <h3 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full bg-primary/20 text-primary text-[9px] font-bold flex items-center justify-center">1</span>
                  URL submitted
                </h3>
                <div className="rounded-lg overflow-hidden border border-border aspect-video">
                  <img src={step1Img} alt="URL submission" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="p-4 bg-card border border-border rounded-2xl">
                <h3 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full bg-primary/20 text-primary text-[9px] font-bold flex items-center justify-center">2</span>
                  Tokens extracted
                </h3>
                <div className="rounded-lg overflow-hidden border border-border aspect-video bg-muted">
                  <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={featureTokensVid} />
                </div>
              </div>
              <div className="p-4 bg-card border border-border rounded-2xl">
                <h3 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full bg-primary/20 text-primary text-[9px] font-bold flex items-center justify-center">3</span>
                  Docs generated
                </h3>
                <div className="rounded-lg overflow-hidden border border-border aspect-video">
                  <img src={step3Img} alt="Docs generated" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* PDF preview */}
            <div className="p-4 bg-card border border-border rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-foreground">Generated documentation</h3>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Download size={11} /> Download PDF
                </button>
              </div>
              <div className="rounded-xl overflow-hidden border border-border">
                <img src={featurePdf} alt="PDF documentation" className="w-full h-auto" />
              </div>
            </div>
          </div>
        )}

        {/* COLORS */}
        {activeTab === "colors" && (
          <div className="space-y-5">
            <div className="p-5 bg-card border border-border rounded-2xl">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold text-foreground">Color Palette</h3>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Download size={11} /> Export tokens
                </button>
              </div>
              <div className="flex flex-wrap gap-6">
                {project.colorTokens?.map((color, i) => (
                  <CopyToken key={i} value={color}>
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.07 }} whileHover={{ scale: 1.1, y: -4 }}
                      className="w-14 h-14 rounded-2xl border border-border shadow-lg cursor-pointer"
                      style={{ background: color }} />
                  </CopyToken>
                ))}
              </div>
            </div>
            {/* Color usage breakdown */}
            <div className="grid sm:grid-cols-3 gap-4">
              {["Primary", "Secondary", "Accent"].map((role, i) => (
                <div key={role} className="p-4 bg-card border border-border rounded-xl">
                  <p className="text-xs text-muted-foreground mb-2">{role} color</p>
                  <div className="w-full h-12 rounded-lg mb-3" style={{ background: project.colorTokens?.[i] ?? "#5B5BD6" }} />
                  <p className="text-sm font-mono text-foreground">{project.colorTokens?.[i] ?? "#5B5BD6"}</p>
                </div>
              ))}
            </div>
            {/* Color harmony visualization */}
            <div className="p-5 bg-card border border-border rounded-2xl">
              <h3 className="text-xs font-semibold text-foreground mb-4">Color harmony</h3>
              <div className="flex gap-0 rounded-xl overflow-hidden h-16">
                {project.colorTokens?.map((color, i) => (
                  <div key={i} className="flex-1 transition-all hover:flex-[2]" style={{ background: color }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TYPOGRAPHY */}
        {activeTab === "typography" && (
          <div className="space-y-5">
            <div className="p-5 bg-card border border-border rounded-2xl">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Typography System</h3>
                  <p className="text-xs text-muted-foreground">Primary: {project.typography?.heading ?? "Inter"} · Body: {project.typography?.body ?? "Inter"}</p>
                </div>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Download size={11} /> Export
                </button>
              </div>
              {/* Type samples */}
              <div className="space-y-5 mb-8 border-b border-border pb-8">
                {[
                  { element: "Display", size: "text-5xl", weight: "font-black", label: "72px / Black" },
                  { element: "Heading 1", size: "text-4xl", weight: "font-bold", label: "48px / Bold" },
                  { element: "Heading 2", size: "text-3xl", weight: "font-semibold", label: "32px / Semibold" },
                  { element: "Heading 3", size: "text-2xl", weight: "font-semibold", label: "24px / Semibold" },
                ].map((t) => (
                  <div key={t.element} className="flex items-baseline gap-4">
                    <span className="text-xs text-muted-foreground w-20 shrink-0">{t.label}</span>
                    <span className={`${t.size} ${t.weight} text-foreground leading-tight`}>{t.element}</span>
                  </div>
                ))}
              </div>
              {/* Full table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-muted-foreground border-b border-border">
                      {["Element", "Family", "Size", "Weight", "Line-height", "Sample"].map(h => (
                        <th key={h} className="text-left pb-2 pr-4 font-medium whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {typographyRows.map((row, i) => (
                      <motion.tr key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}>
                        <td className="py-2.5 pr-4 font-semibold text-primary">{row.element}</td>
                        <td className="py-2.5 pr-4 font-mono text-muted-foreground">{project.typography?.heading ?? "Inter"}</td>
                        <td className="py-2.5 pr-4">{row.size}</td>
                        <td className="py-2.5 pr-4">{row.weight}</td>
                        <td className="py-2.5 pr-4">{row.lh}</td>
                        <td className="py-2.5 text-muted-foreground italic truncate max-w-[120px]">{row.sample}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SPACING */}
        {activeTab === "spacing" && (
          <div className="space-y-5">
            <div className="p-5 bg-card border border-border rounded-2xl">
              <h3 className="text-sm font-semibold text-foreground mb-5">Spacing Scale</h3>
              <div className="space-y-3">
                {spacingTokens.map((s, i) => (
                  <motion.div key={s.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-4">
                    <span className="text-xs font-mono text-primary w-8 shrink-0">{s.name}</span>
                    <div className="bg-primary/30 rounded-sm" style={{ height: 8, width: parseInt(s.px) * 2.5 }} />
                    <span className="text-xs text-muted-foreground font-mono">{s.px} / {s.rem}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-card border border-border rounded-xl">
                <h4 className="text-xs font-semibold text-foreground mb-3">Border radius</h4>
                {["sm: 4px", "md: 8px", "lg: 12px", "xl: 16px", "2xl: 24px", "full: 9999px"].map((r) => (
                  <div key={r} className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-primary/20 border border-primary/30" style={{ borderRadius: r.split(": ")[1] }} />
                    <span className="text-xs font-mono text-muted-foreground">{r}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 bg-card border border-border rounded-xl">
                <h4 className="text-xs font-semibold text-foreground mb-3">Shadows</h4>
                {["None", "Small", "Medium", "Large", "XL", "2XL"].map((name, i) => (
                  <div key={name} className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-6 bg-card rounded-lg border border-border"
                      style={{ boxShadow: i === 0 ? "none" : `0 ${i*2}px ${i*8}px rgba(0,0,0,${0.1 + i*0.05})` }} />
                    <span className="text-xs text-muted-foreground">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOKEN CODE */}
        {activeTab === "tokens" && (
          <div className="space-y-4">
            <div className="p-5 bg-card border border-border rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">CSS Variables</h3>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Copy size={11} /> Copy all
                </button>
              </div>
              <pre className="bg-muted/50 rounded-xl p-4 text-xs font-mono text-muted-foreground overflow-x-auto leading-relaxed">
{`:root {
  /* Colors */
${project.colorTokens?.map((c,i)=>`  --color-${['primary','secondary','accent','neutral','surface'][i]??`token-${i}`}: ${c};`).join('\n')}

  /* Typography */
  --font-heading: '${project.typography?.heading ?? "Inter"}', sans-serif;
  --font-body: '${project.typography?.body ?? "Inter"}', sans-serif;

  /* Spacing scale */
  --spacing-xs:  0.25rem; /* 4px */
  --spacing-sm:  0.5rem;  /* 8px */
  --spacing-md:  1rem;    /* 16px */
  --spacing-lg:  1.5rem;  /* 24px */
  --spacing-xl:  2rem;    /* 32px */
  --spacing-2xl: 3rem;    /* 48px */

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-full: 9999px;
}`}
              </pre>
            </div>
            <div className="p-5 bg-card border border-border rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">JSON Tokens</h3>
                <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Download size={11} /> Download JSON
                </button>
              </div>
              <pre className="bg-muted/50 rounded-xl p-4 text-xs font-mono text-muted-foreground overflow-x-auto leading-relaxed">
{`{
  "colors": {
${project.colorTokens?.map((c,i)=>`    "${['primary','secondary','accent','neutral','surface'][i]??`token${i}`}": "${c}"`).join(',\n')}
  },
  "typography": {
    "fontHeading": "${project.typography?.heading ?? "Inter"}",
    "fontBody": "${project.typography?.body ?? "Inter"}",
    "scaleBase": "16px",
    "scaleRatio": 1.25
  },
  "spacing": {
    "xs": "4px", "sm": "8px", "md": "16px",
    "lg": "24px", "xl": "32px", "2xl": "48px"
  }
}`}
              </pre>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
