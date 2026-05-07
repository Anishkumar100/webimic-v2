import { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Globe, ArrowRight, CheckCircle, Zap, Palette, FileText, Layers, ArrowUpRight } from "lucide-react";
import { useScanStore } from "@/stores/useScanStore";
import { useUIStore } from "@/stores/useUIStore";
import RadarScan from "@/components/ui/RadarScan";

import step1Img         from "@assets/step1-submit-url_1778192448870.jpeg";
import step2Video       from "@assets/step2-radar_1778192448872.mp4";
import step3Img         from "@assets/step3-generate-docs_1778192448870.jpeg";
import featureTokensVid from "@assets/feature-tokens_1778192448873.mp4";

const scanSteps = [
  "Fetching page resources...",
  "Parsing CSS variables and tokens...",
  "Extracting color palette...",
  "Analyzing typography scale...",
  "Measuring spacing system...",
  "Identifying UI components...",
  "Generating redesign comparison...",
  "Building design documentation...",
  "Finalizing export bundle...",
];

const popularSites = [
  { label: "Stripe", url: "https://stripe.com", desc: "Payment infrastructure" },
  { label: "Linear", url: "https://linear.app", desc: "Issue tracker" },
  { label: "Vercel", url: "https://vercel.com", desc: "Deployment platform" },
  { label: "Notion", url: "https://notion.so", desc: "Workspace tool" },
  { label: "Figma", url: "https://figma.com", desc: "Design tool" },
  { label: "GitHub", url: "https://github.com", desc: "Code hosting" },
];

export default function ScanPage() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [phase, setPhase] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const { startScan, updateProgress, projects } = useScanStore();
  const { addNotification } = useUIStore();
  const [, setLocation] = useLocation();
  const intervalRef = useRef(null);
  const lastProject = projects[0];

  const handleScan = () => {
    setUrlError("");
    try {
      const check = url.startsWith("http") ? url : "https://" + url;
      new URL(check);
      const normalizedUrl = check;
      setPhase("scanning");
      startScan(normalizedUrl);

      let p = 0;
      intervalRef.current = setInterval(() => {
        p += Math.random() * 3 + 1;
        if (p >= 100) {
          p = 100;
          clearInterval(intervalRef.current);
          updateProgress(100);
          setProgress(100);
          setTimeout(() => {
            setPhase("done");
            addNotification(`Scan for ${new URL(normalizedUrl).hostname} completed`);
          }, 600);
        } else {
          updateProgress(p);
          setProgress(p);
          setStepIndex(Math.min(Math.floor((p / 100) * scanSteps.length), scanSteps.length - 1));
        }
      }, 120);
    } catch {
      setUrlError("Please enter a valid website URL.");
    }
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-xl font-semibold text-foreground mb-1">New Scan</h1>
        <p className="text-sm text-muted-foreground mb-6">Enter any public URL to extract its design system.</p>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main scan area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {phase === "idle" && (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {/* URL input */}
                  <div className="p-5 bg-card border border-border rounded-2xl mb-4">
                    <label className="block text-xs font-medium text-muted-foreground mb-2">Website URL</label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="relative flex-1">
                        <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input type="url" value={url} onChange={(e) => setUrl(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleScan()}
                          placeholder="https://stripe.com"
                          className="w-full pl-9 pr-4 py-3 bg-muted/40 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring focus:border-primary/50 transition-all" />
                      </div>
                      <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={handleScan}
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary hover:opacity-90 whitespace-nowrap">
                        <Zap size={14} /> Scan now
                      </motion.button>
                    </div>
                    {urlError && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-destructive mt-2">{urlError}</motion.p>
                    )}
                  </div>

                  {/* Popular sites */}
                  <div className="mb-5">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Popular sites to try</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {popularSites.map((site) => (
                        <button key={site.url} onClick={() => setUrl(site.url)}
                          className="flex items-start gap-2 p-3 text-left bg-card border border-border rounded-xl hover:border-primary/40 hover:bg-primary/5 transition-all group">
                          <Globe size={13} className="text-muted-foreground group-hover:text-primary mt-0.5 shrink-0 transition-colors" />
                          <div>
                            <p className="text-xs font-medium text-foreground">{site.label}</p>
                            <p className="text-[10px] text-muted-foreground">{site.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* What you'll get */}
                  <div className="p-5 bg-card border border-border rounded-2xl">
                    <p className="text-xs font-semibold text-foreground mb-4">What you'll receive</p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {[
                        { icon: Palette, label: "Color Tokens", desc: "Full palette in HEX, RGB, HSL + CSS vars" },
                        { icon: FileText, label: "PDF Report", desc: "Publication-ready design documentation" },
                        { icon: Layers, label: "Type & Spacing", desc: "Typography scale + spacing system map" },
                      ].map((item) => (
                        <div key={item.label} className="flex flex-col items-center text-center p-3 bg-muted/30 rounded-xl">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                            <item.icon size={14} className="text-primary" />
                          </div>
                          <p className="text-xs font-medium text-foreground mb-0.5">{item.label}</p>
                          <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {phase === "scanning" && (
                <motion.div key="scanning" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="flex flex-col items-center py-8">
                  <RadarScan progress={progress} size={220} />
                  <div className="mt-6 w-full max-w-sm">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                      <span className="truncate pr-4">{url}</span>
                      <span className="shrink-0 font-mono">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-3">
                      <motion.div className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                        animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.p key={stepIndex} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }} className="text-xs text-muted-foreground text-center">
                        {scanSteps[stepIndex]}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-sm">
                    {[
                      { label: "Colors found", value: Math.floor(progress / 10) },
                      { label: "Fonts detected", value: Math.min(3, Math.floor(progress / 33)) },
                      { label: "Tokens extracted", value: Math.floor(progress * 0.8) },
                    ].map((s) => (
                      <div key={s.label} className="p-3 bg-card border border-border rounded-xl text-center">
                        <p className="text-lg font-bold text-foreground">{s.value}</p>
                        <p className="text-[9px] text-muted-foreground">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {phase === "done" && (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-20 h-20 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center mb-5">
                    <CheckCircle size={36} className="text-green-400" />
                  </motion.div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">Scan complete!</h2>
                  <p className="text-sm text-muted-foreground mb-6">Your design system has been extracted and documented.</p>
                  <div className="grid sm:grid-cols-3 gap-3 w-full max-w-sm mb-6">
                    {[
                      { label: "Colors",  value: "12" },
                      { label: "Fonts",   value: "3" },
                      { label: "Tokens",  value: "74" },
                    ].map((s) => (
                      <div key={s.label} className="p-3 bg-card border border-primary/20 rounded-xl">
                        <p className="text-xl font-bold text-primary">{s.value}</p>
                        <p className="text-xs text-muted-foreground">{s.label} found</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                      onClick={() => projects[0] && setLocation(`/dashboard/project/${projects[0].id}`)}
                      className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary">
                      View results <ArrowRight size={14} />
                    </motion.button>
                    <button onClick={() => { setPhase("idle"); setUrl(""); setProgress(0); }}
                      className="px-5 py-3 bg-card border border-border rounded-xl text-sm text-muted-foreground hover:text-foreground transition-colors">
                      Scan another site
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar: How-to + recent */}
          <div className="space-y-4">
            {/* How-it-works mini */}
            <div className="p-4 bg-card border border-border rounded-2xl">
              <p className="text-xs font-semibold text-foreground mb-3">How it works</p>
              <div className="space-y-3">
                {[
                  { num: "1", title: "Submit URL", img: step1Img, type: "image" },
                  { num: "2", title: "Radar scan",  img: step2Video, type: "video" },
                  { num: "3", title: "Get docs",    img: step3Img, type: "image" },
                ].map((s) => (
                  <div key={s.num} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg overflow-hidden border border-border shrink-0">
                      {s.type === "video"
                        ? <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={s.img} />
                        : <img src={s.img} alt={s.title} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-primary/15 text-primary text-[9px] font-bold flex items-center justify-center shrink-0">{s.num}</span>
                      <span className="text-xs text-muted-foreground">{s.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Token preview */}
            <div className="p-4 bg-card border border-border rounded-2xl overflow-hidden">
              <p className="text-xs font-semibold text-foreground mb-3">Token extraction preview</p>
              <div className="rounded-lg overflow-hidden border border-border aspect-video">
                <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={featureTokensVid} />
              </div>
            </div>

            {/* Recent project */}
            {lastProject && (
              <div className="p-4 bg-card border border-border rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-foreground">Last scan</p>
                  <Link href={`/dashboard/project/${lastProject.id}`}>
                    <span className="text-xs text-primary hover:underline cursor-pointer flex items-center gap-0.5">
                      View <ArrowUpRight size={10} />
                    </span>
                  </Link>
                </div>
                <div className="rounded-lg overflow-hidden border border-border aspect-video mb-2">
                  <img src={lastProject.thumbnail} alt={lastProject.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-xs font-medium text-foreground truncate">{lastProject.name}</p>
                <p className="text-[10px] text-muted-foreground">{lastProject.url}</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
