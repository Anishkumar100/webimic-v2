import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check, Zap, ArrowRight, Sliders, Palette, FileText, Code, Globe, BarChart2, Cpu, Lock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

import heroCircuitVideo from "@assets/hero-circuit_1778192448874.mp4";
import featureBAImg     from "@assets/feature-before-after_1778192448871.jpeg";
import featurePdf       from "@assets/feature-pdf-spread_1778192448871.jpeg";
import featureTokensVid from "@assets/feature-tokens_1778192448873.mp4";
import featureDashVid   from "@assets/feature-dashboard_1778192448873.mp4";
import step1Img         from "@assets/step1-submit-url_1778192448870.jpeg";
import step2Video       from "@assets/step2-radar_1778192448872.mp4";
import step3Img         from "@assets/step3-generate-docs_1778192448870.jpeg";
import heroBrowserSketch from "@assets/hero-browser-sketch_1778192448871.jpeg";
import ctaBg            from "@assets/cta-circuit-overlay_1778192448869.jpeg";

function Reveal({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/* Before/After slider */
function BASlider({ before, after }) {
  const [pos, setPos] = useState(50);
  const [drag, setDrag] = useState(false);
  const ref = { current: null };
  const update = (x, el) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.max(4, Math.min(96, ((x - r.left) / r.width) * 100)));
  };
  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-border cursor-ew-resize select-none"
      onMouseMove={(e) => drag && update(e.clientX, e.currentTarget)}
      onMouseDown={(e) => { setDrag(true); update(e.clientX, e.currentTarget); }}
      onMouseUp={() => setDrag(false)} onMouseLeave={() => setDrag(false)}
      onTouchMove={(e) => update(e.touches[0].clientX, e.currentTarget)}>
      <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={after} alt="After" className="w-full h-full object-cover" style={{ minWidth: "100%", minHeight: "100%" }} />
      </div>
      <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-glow pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-xl flex items-center justify-center gap-0.5">
          <div className="w-0.5 h-3.5 bg-gray-400 rounded-full" /><div className="w-0.5 h-3.5 bg-gray-400 rounded-full" />
        </div>
      </div>
      <div className="absolute top-3 left-3 pointer-events-none px-2 py-1 bg-black/70 rounded text-[10px] text-white font-semibold">ORIGINAL</div>
      <div className="absolute top-3 right-3 pointer-events-none px-2 py-1 bg-primary/80 rounded text-[10px] text-white font-semibold">AI REDESIGN</div>
    </div>
  );
}

const coreFeatures = [
  {
    icon: Sliders, title: "Before / After Comparison",
    desc: "Drag an interactive slider to compare the original website against an AI-generated redesign using the extracted design system.",
    media: featureBAImg, type: "image",
    bullets: ["Pixel-perfect side-by-side comparison", "AI-generated redesign in seconds", "Export comparison as image or PDF", "Share with a single link"],
  },
  {
    icon: Palette, title: "Design Token Extraction",
    desc: "Automatically extract every color, font, spacing value, border radius, and shadow from any website into structured tokens.",
    media: featureTokensVid, type: "video",
    bullets: ["Full color palette with HEX, RGB, HSL", "Typography scale detection", "Spacing system mapping", "Figma, CSS, JSON, Style Dictionary export"],
  },
  {
    icon: FileText, title: "PDF Documentation Generator",
    desc: "One-click generation of a publication-ready design brief — fully branded, properly typeset, ready for clients.",
    media: featurePdf, type: "image",
    bullets: ["Color swatches with codes", "Type scale table", "Component inventory", "Print-ready A4 / Letter layout"],
  },
  {
    icon: BarChart2, title: "Analytics Dashboard",
    desc: "Track every scanned project, visualize design quality scores over time, and spot patterns across all your analyses.",
    media: featureDashVid, type: "video",
    bullets: ["Design quality scoring", "Historical trend charts", "Cross-project comparisons", "Export reports as CSV or PDF"],
  },
];

const technicalFeatures = [
  { icon: Cpu, title: "AI-Powered Scanning", desc: "Our engine goes beyond CSS parsing — it uses computer vision to detect patterns and hierarchy invisible in the code." },
  { icon: Code, title: "REST API Access", desc: "Integrate Webimic into your workflow. Trigger scans, fetch tokens, and download reports via our developer API." },
  { icon: Globe, title: "Any Public Website", desc: "Works on any publicly accessible URL — no browser extension, no login to the target site required." },
  { icon: Lock, title: "Privacy First", desc: "We never store full page content. Only extracted tokens and metadata are retained. Your clients' sites stay private." },
];

export default function FeaturesPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-15" src={heroCircuitVideo} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-5">Everything included</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5">
              Every feature you need to<br className="hidden sm:block" /> master any design system
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              From URL to complete design documentation in under 30 seconds. Here's everything Webimic does.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/signup">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary">
                  <Zap size={14} /> Start free — 5 scans/month
                </motion.button>
              </Link>
              <Link href="/login">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-6 py-3 bg-white/5 text-foreground rounded-xl text-sm font-medium border border-border hover:bg-white/10">
                  Sign in <ArrowRight size={13} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core features */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">Core features</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Powerful tools for design intelligence</h2>
          </div>
        </Reveal>

        <div className="space-y-20 sm:space-y-28">
          {coreFeatures.map((feat, i) => (
            <Reveal key={i} delay={0.05}>
              <div className={`grid md:grid-cols-2 gap-8 sm:gap-14 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
                    <feat.icon size={13} className="text-primary" />
                    <span className="text-xs font-semibold text-primary">Feature {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">{feat.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed">{feat.desc}</p>
                  <ul className="space-y-2.5">
                    {feat.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                          <Check size={10} className="text-primary" />
                        </div>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`rounded-2xl overflow-hidden border border-border shadow-xl aspect-video ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  {feat.type === "video"
                    ? <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={feat.media} />
                    : <img src={feat.media} alt={feat.title} className="w-full h-full object-cover" />}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Before/After interactive demo */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `url(${ctaBg})`, backgroundSize: "cover" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="relative max-w-4xl mx-auto px-4">
          <Reveal>
            <div className="text-center mb-10">
              <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">Live demo</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Try the before/after comparison</h2>
              <p className="text-sm sm:text-base text-muted-foreground">Drag the slider to compare original vs AI redesign.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <BASlider before={step1Img} after={featureBAImg} />
          </Reveal>
        </div>
      </section>

      {/* Technical features grid */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">Under the hood</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Built for serious teams</h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {technicalFeatures.map((f, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="p-5 bg-card border border-border rounded-2xl hover:border-primary/30 transition-all">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon size={16} className="text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Scan process visual */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">How scanning works</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">A 3-stage deep scan</h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { num: "01", title: "Submit URL", desc: "Paste any public URL. We handle SPAs, static sites, and complex CSS frameworks.", media: step1Img, type: "image" },
            { num: "02", title: "Radar Scan", desc: "Our AI engine scans 200+ design properties in real time using a multi-pass analysis.", media: step2Video, type: "video" },
            { num: "03", title: "Generate Docs", desc: "Receive your full design system documentation, tokens, and comparison report.", media: step3Img, type: "image" },
          ].map((step, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center">
                <div className="relative w-full rounded-2xl overflow-hidden border border-border bg-card aspect-video mb-4">
                  {step.type === "video"
                    ? <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={step.media} />
                    : <img src={step.media} alt={step.title} className="w-full h-full object-cover" />}
                  <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-primary">{step.num}</span>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1.5">{step.title}</h3>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-2xl mx-auto px-4 text-center">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Ready to reverse-engineer any design?</h2>
          <p className="text-muted-foreground mb-8 text-sm sm:text-base">Start with 5 free scans — no credit card required.</p>
          <Link href="/signup">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary">
              <Zap size={15} /> Get started for free <ArrowRight size={14} />
            </motion.button>
          </Link>
        </Reveal>
      </section>

      {/* Footer stub */}
      <footer className="border-t border-border py-8 px-4 text-center">
        <p className="text-xs text-muted-foreground">© 2024 Webimic · <Link href="/"><span className="hover:text-foreground cursor-pointer transition-colors">Home</span></Link> · <Link href="/login"><span className="hover:text-foreground cursor-pointer transition-colors">Sign in</span></Link></p>
      </footer>
    </div>
  );
}
