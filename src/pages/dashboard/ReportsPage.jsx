import { useState } from "react";
import { motion } from "framer-motion";
import { Download, FileText, Clock, ExternalLink, CheckCircle, Loader, Eye, Share2, Plus } from "lucide-react";
import { useScanStore } from "@/stores/useScanStore";
import { Link } from "wouter";

import featurePdf   from "@assets/feature-pdf-spread_1778192448871.jpeg";
import step3Img     from "@assets/step3-generate-docs_1778192448870.jpeg";

const reportFormats = [
  { id: "pdf", label: "PDF Report", icon: "📄", desc: "Full design documentation, print-ready A4", ext: ".pdf" },
  { id: "json", label: "JSON Tokens", icon: "🗂️", desc: "Machine-readable design tokens", ext: ".json" },
  { id: "css", label: "CSS Variables", icon: "💅", desc: "Drop-in CSS custom properties", ext: ".css" },
  { id: "figma", label: "Figma Tokens", icon: "🎨", desc: "Compatible with Figma Variables", ext: ".json" },
];

const mockReports = [
  { id: "r1", name: "Stripe Design System Report", project: "Stripe Homepage", format: "pdf", size: "2.4 MB", generatedAt: new Date(Date.now() - 1000*60*30).toISOString(), status: "ready" },
  { id: "r2", name: "Stripe Color Tokens", project: "Stripe Homepage", format: "json", size: "14 KB", generatedAt: new Date(Date.now() - 1000*60*32).toISOString(), status: "ready" },
  { id: "r3", name: "Linear App Design System", project: "Linear App", format: "pdf", size: "1.8 MB", generatedAt: new Date(Date.now() - 1000*3600*25).toISOString(), status: "ready" },
  { id: "r4", name: "Linear CSS Variables", project: "Linear App", format: "css", size: "8 KB", generatedAt: new Date(Date.now() - 1000*3600*25).toISOString(), status: "ready" },
  { id: "r5", name: "Q2 Agency Report Bundle", project: "All projects", format: "pdf", size: "12.1 MB", generatedAt: new Date(Date.now() - 1000*3600*72).toISOString(), status: "ready" },
];

const timeAgo = (iso) => {
  const s = Math.round((Date.now() - new Date(iso)) / 1000);
  if (s < 3600) return `${Math.round(s/60)}m ago`;
  if (s < 86400) return `${Math.round(s/3600)}h ago`;
  return `${Math.round(s/86400)}d ago`;
};

const formatColors = {
  pdf: "text-red-400 bg-red-400/10",
  json: "text-yellow-400 bg-yellow-400/10",
  css: "text-blue-400 bg-blue-400/10",
  figma: "text-purple-400 bg-purple-400/10",
};

export default function ReportsPage() {
  const { projects } = useScanStore();
  const [selectedProject, setSelectedProject] = useState("all");
  const [generating, setGenerating] = useState(null);
  const [generated, setGenerated] = useState(new Set());

  const handleGenerate = (formatId) => {
    setGenerating(formatId);
    setTimeout(() => {
      setGenerating(null);
      setGenerated(prev => new Set([...prev, formatId]));
    }, 2000);
  };

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-foreground mb-1">Reports & Exports</h1>
          <p className="text-sm text-muted-foreground">Generate and download your design documentation.</p>
        </div>
      </div>

      {/* PDF preview hero */}
      <div className="grid md:grid-cols-2 gap-5 mb-6">
        <div className="rounded-2xl overflow-hidden border border-border">
          <img src={featurePdf} alt="PDF Report preview" className="w-full h-auto" />
        </div>
        <div className="rounded-2xl overflow-hidden border border-border">
          <img src={step3Img} alt="Documentation generated" className="w-full h-auto" />
        </div>
      </div>

      {/* Generate new report */}
      <div className="p-5 bg-card border border-border rounded-2xl mb-6">
        <h2 className="text-sm font-semibold text-foreground mb-4">Generate New Report</h2>
        <div className="mb-4">
          <label className="block text-xs font-medium text-muted-foreground mb-1.5">Select project</label>
          <select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)}
            className="w-full sm:w-auto px-3 py-2.5 bg-muted/40 border border-border rounded-xl text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
            <option value="all">All projects</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {reportFormats.map((fmt) => (
            <motion.div key={fmt.id} whileHover={{ y: -2 }}
              className="p-4 bg-muted/30 border border-border rounded-xl">
              <div className="text-2xl mb-2">{fmt.icon}</div>
              <p className="text-sm font-medium text-foreground mb-0.5">{fmt.label}</p>
              <p className="text-xs text-muted-foreground mb-3">{fmt.desc}</p>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => handleGenerate(fmt.id)}
                disabled={generating === fmt.id}
                className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all ${
                  generated.has(fmt.id)
                    ? "bg-green-400/10 text-green-400 border border-green-400/20"
                    : "bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
                }`}>
                {generating === fmt.id ? (
                  <><Loader size={11} className="animate-spin" /> Generating...</>
                ) : generated.has(fmt.id) ? (
                  <><Download size={11} /> Download {fmt.ext}</>
                ) : (
                  <><Plus size={11} /> Generate</>
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Existing reports */}
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-3">Report History</h2>
        <div className="space-y-2">
          {mockReports.map((report, i) => (
            <motion.div key={report.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-all group">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0 text-base">
                  {reportFormats.find(f => f.id === report.format)?.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{report.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase ${formatColors[report.format]}`}>
                      {report.format}
                    </span>
                    <span className="text-xs text-muted-foreground">{report.project}</span>
                    <span className="text-xs text-muted-foreground hidden sm:inline">· {report.size}</span>
                    <span className="text-xs text-muted-foreground hidden md:inline">· {timeAgo(report.generatedAt)}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 ml-12 sm:ml-0">
                <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg hover:text-foreground hover:bg-white/10 transition-all">
                  <Eye size={11} /> Preview
                </button>
                <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-muted-foreground bg-muted/40 rounded-lg hover:text-foreground hover:bg-white/10 transition-all">
                  <Share2 size={11} /> Share
                </button>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs bg-primary text-primary-foreground rounded-lg">
                  <Download size={11} /> Download
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
