import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ArrowRight, Zap, ChevronRight, Star, Check, Globe,
  Layers, FileText, Sliders, Play, Code, Download
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

import heroVideo        from "@assets/hero-nebula_1778192448873.mp4";
import heroCircuitVideo from "@assets/hero-circuit_1778192448874.mp4";
import orbVideo         from "@assets/Firefly_The_orb_awakens_in_a_mesmerizing_sequence_over_5_secon_1778192448872.mp4";
import step1Img         from "@assets/step1-submit-url_1778192448870.jpeg";
import step2Video       from "@assets/step2-radar_1778192448872.mp4";
import step3Img         from "@assets/step3-generate-docs_1778192448870.jpeg";
import featureBAImg     from "@assets/feature-before-after_1778192448871.jpeg";
import featurePdf       from "@assets/feature-pdf-spread_1778192448871.jpeg";
import featureTokensVid from "@assets/feature-tokens_1778192448873.mp4";
import featureDashVid   from "@assets/feature-dashboard_1778192448873.mp4";
import heroBrowserSketch from "@assets/hero-browser-sketch_1778192448871.jpeg";
import statsGlowVid     from "@assets/stats-glow_1778192448872.mp4";
import testimonialsBg   from "@assets/testimonials-bg-texture_1778192448870.png";
import ctaBg            from "@assets/cta-circuit-overlay_1778192448869.jpeg";
import logoPath         from "@assets/webimic-logo_1778192448869.png";

/* ─── Before/After Slider Component ─── */
function BeforeAfterSlider({ before, after, labelA = "Original", labelB = "Redesign" }) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const ref = useRef(null);

  const update = (clientX) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  };

  const onMouse = (e) => { if (dragging) update(e.clientX); };
  const onTouch = (e) => update(e.touches[0].clientX);

  return (
    <div
      ref={ref}
      className="relative w-full aspect-video rounded-2xl overflow-hidden border border-border cursor-ew-resize select-none"
      onMouseMove={onMouse}
      onMouseDown={(e) => { setDragging(true); update(e.clientX); }}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchMove={onTouch}
      onTouchStart={(e) => update(e.touches[0].clientX)}
    >
      <img src={before} alt={labelA} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={after} alt={labelB} className="w-full h-full object-cover" style={{ minWidth: "100%", minHeight: "100%" }} />
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{ left: `${pos}%`, width: 2, background: "white", boxShadow: "0 0 12px rgba(255,255,255,0.7)" }} />
      <div className="absolute top-1/2 -translate-y-1/2 pointer-events-none" style={{ left: `calc(${pos}% - 20px)` }}>
        <div className="w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center gap-0.5">
          <div className="w-0.5 h-4 bg-gray-400 rounded-full" />
          <div className="w-0.5 h-4 bg-gray-400 rounded-full" />
        </div>
      </div>
      <div className="absolute top-3 left-3 pointer-events-none px-2 py-1 bg-black/70 backdrop-blur-sm rounded-md text-[10px] text-white font-semibold uppercase tracking-wider">{labelA}</div>
      <div className="absolute top-3 right-3 pointer-events-none px-2 py-1 bg-primary/80 backdrop-blur-sm rounded-md text-[10px] text-white font-semibold uppercase tracking-wider">{labelB}</div>
    </div>
  );
}

/* ─── Scroll reveal ─── */
function Reveal({ children, delay = 0, y = 20 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

/* ─── HERO ─── */
const heroWords = ["any website", "your competitors", "design inspiration", "client sites", "award winners"];

function HeroSection() {
  const [wi, setWi] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWi(i => (i + 1) % heroWords.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-25" src={heroVideo} />
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-10" src={orbVideo} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto pt-20 pb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Trusted by 3,200+ designers worldwide
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.06] mb-6">
          Reverse-engineer the design of{" "}
          <AnimatePresence mode="wait">
            <motion.span key={wi} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }} className="text-gradient">
              {heroWords[wi]}
            </motion.span>
          </AnimatePresence>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          Paste a URL. Webimic scans its design system and generates complete documentation — color tokens, typography, spacing, and a stunning before/after redesign — in under 30 seconds.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-3 mb-16">
          <Link href="/signup">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium text-sm glow-primary hover:opacity-90">
              <Zap size={15} /> Start scanning for free <ArrowRight size={14} />
            </motion.button>
          </Link>
          <Link href="/features">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 text-foreground rounded-xl font-medium text-sm border border-border hover:bg-white/10">
              Explore features <ChevronRight size={14} />
            </motion.button>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
          className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-border shadow-2xl bg-card">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-muted/30">
            <div className="w-3 h-3 rounded-full bg-red-400/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
            <div className="w-3 h-3 rounded-full bg-green-400/60" />
            <div className="flex-1 mx-4 px-3 py-1 bg-muted/50 rounded-md text-xs text-muted-foreground font-mono">webimic.app/dashboard</div>
          </div>
          <img src={heroBrowserSketch} alt="Webimic dashboard interface" className="w-full h-auto" />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ─── */
function HowItWorks() {
  const steps = [
    { num: "01", title: "Submit any URL", desc: "Paste the URL of any public website. Webimic accepts any domain — competitors, inspiration, client sites, or award winners.", media: step1Img, type: "image" },
    { num: "02", title: "AI radar scan", desc: "Our engine deep-scans the site's design system — colors, fonts, spacing, component patterns, visual hierarchy, and animation cues.", media: step2Video, type: "video" },
    { num: "03", title: "Get your docs", desc: "Download a complete design documentation PDF, token files in JSON/CSS, and an AI-generated before/after redesign with your brand applied.", media: step3Img, type: "image" },
  ];

  return (
    <section id="product" className="py-24 sm:py-32 px-4 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-16 sm:mb-20">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">How it works</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">From URL to design doc in 3 steps</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">No configuration. No setup. Just paste a URL and get a complete design brief.</p>
        </div>
      </Reveal>

      <div className="relative grid sm:grid-cols-3 gap-8 sm:gap-6">
        <div className="absolute top-24 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-border to-transparent hidden sm:block" />
        {steps.map((step, i) => (
          <Reveal key={step.num} delay={i * 0.12}>
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-5 w-full max-w-xs mx-auto rounded-2xl overflow-hidden border border-border bg-card aspect-video">
                {step.type === "video"
                  ? <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={step.media} />
                  : <img src={step.media} alt={step.title} className="w-full h-full object-cover" />}
                <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{step.num}</span>
                </div>
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── BEFORE / AFTER SHOWCASE ─── */
function BeforeAfterSection() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-10" src={heroCircuitVideo} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      <div className="relative max-w-5xl mx-auto px-4">
        <Reveal>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">Before / After</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              See the redesign in real-time
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
              Webimic generates an AI-powered redesign comparison for every scanned site. Drag the slider to compare the original design against the extracted design system applied to a fresh layout.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <BeforeAfterSlider before={step1Img} after={featureBAImg} labelA="Original site" labelB="AI redesign" />
        </Reveal>
        <Reveal delay={0.2}>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { label: "Colors extracted", value: "12 tokens" },
              { label: "Typography scale", value: "5 styles" },
              { label: "Scan time", value: "28 sec" },
            ].map((item) => (
              <div key={item.label} className="p-4 bg-card border border-border rounded-xl text-center">
                <p className="text-lg font-bold text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FEATURES ─── */
const features = [
  { icon: Sliders, title: "Before / After Comparison", desc: "Interactive pixel-perfect slider comparing the original site against an AI-generated redesign with your extracted tokens.", media: featureBAImg, type: "image" },
  { icon: Palette, title: "Design Token Extraction", desc: "Export complete token sets in Figma, CSS, JSON, and Style Dictionary formats — ready to drop into any project.", media: featureTokensVid, type: "video" },
  { icon: FileText, title: "PDF Documentation", desc: "One-click generation of a publication-ready design brief with color swatches, type scales, and component previews.", media: featurePdf, type: "image" },
  { icon: BarChart, title: "Analytics Dashboard", desc: "Track every scanned site, compare scores over time, and export aggregated reports for client presentations.", media: featureDashVid, type: "video" },
];

import { Palette, BarChart } from "lucide-react";

function FeaturesSection() {
  const [active, setActive] = useState(0);
  return (
    <section id="features" className="py-20 sm:py-28 max-w-6xl mx-auto px-4">
      <Reveal>
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">Features</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Everything you need to understand any design</h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">From a single URL to a complete, shareable design system in seconds.</p>
        </div>
      </Reveal>
      <div className="grid md:grid-cols-5 gap-6 sm:gap-8 items-start">
        <div className="md:col-span-2 space-y-2">
          {features.map((f, i) => (
            <motion.button key={i} whileHover={{ x: 3 }} onClick={() => setActive(i)}
              className={`w-full text-left px-4 py-4 rounded-xl border transition-all ${
                active === i ? "border-primary/50 bg-primary/8 text-foreground" : "border-border bg-card hover:bg-white/5 text-muted-foreground"
              }`}>
              <div className="flex items-start gap-3">
                <f.icon size={15} className={active === i ? "text-primary mt-0.5" : "text-muted-foreground mt-0.5"} />
                <div>
                  <p className="font-medium text-sm mb-1">{f.title}</p>
                  <p className="text-xs leading-relaxed opacity-80">{f.desc}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
        <div className="md:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }} className="rounded-2xl overflow-hidden border border-border bg-card aspect-video shadow-xl">
              {features[active].type === "video"
                ? <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={features[active].media} />
                : <img src={features[active].media} alt={features[active].title} className="w-full h-full object-cover" />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ─── STATS ─── */
function StatsSection() {
  const stats = [
    { value: 47823, suffix: "+", label: "Scans completed" },
    { value: 3241, suffix: "+", label: "Active users" },
    { value: 87, suffix: "%", label: "Avg design score" },
    { value: 28, suffix: "s", label: "Average scan time" },
  ];
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-20" src={statsGlowVid} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PDF SPREAD SHOWCASE ─── */
function DocShowcase() {
  return (
    <section className="py-20 sm:py-28 max-w-6xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
        <Reveal>
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">Documentation</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Publication-ready design briefs</h2>
            <p className="text-muted-foreground mb-6 text-sm sm:text-base leading-relaxed">
              Every scan generates a gorgeous, print-ready PDF containing your extracted color palette, typography system, spacing scale, and component inventory. Share directly with clients or import into Figma.
            </p>
            <ul className="space-y-3 mb-8">
              {["One-click PDF generation", "Figma-ready token export", "CSS & JSON design tokens", "Component inventory report"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                    <Check size={11} className="text-primary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/signup">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary">
                <Download size={14} /> Try it free
              </motion.button>
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl overflow-hidden border border-border shadow-2xl">
            <img src={featurePdf} alt="PDF documentation spread" className="w-full h-auto" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
const testimonials = [
  { name: "Priya Mehta", role: "Lead Designer at Vercel", text: "Webimic replaced our 3-day design audit with a 30-second scan. The token output alone saves us hours per project.", avatar: "P" },
  { name: "James Thornton", role: "Frontend Architect at Figma", text: "I paste a competitor's URL and get their entire design system extracted. The before/after comparison is incredible.", avatar: "J" },
  { name: "Sara Okonkwo", role: "Design Director at Stripe", text: "The PDF documentation output is publication-quality. Our clients think we spent days on it.", avatar: "S" },
  { name: "Marco Alvarez", role: "UI Engineer at Linear", text: "Finally a tool that understands design systems at a code level. The token extraction is frighteningly accurate.", avatar: "M" },
  { name: "Li Wei", role: "Product Designer at Notion", text: "Webimic is the first tool that actually understands our design language. We use it before every client kickoff.", avatar: "L" },
  { name: "Yuki Tanaka", role: "Creative Director at Shopify", text: "The scan quality blew me away. Every color, font, and spacing value extracted perfectly.", avatar: "Y" },
];

function TestimonialsSection() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 opacity-15" style={{ backgroundImage: `url(${testimonialsBg})`, backgroundSize: "cover" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      <div className="relative max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">Testimonials</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Loved by design teams worldwide</h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <motion.div whileHover={{ y: -3 }} className="p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-border hover:border-primary/30 transition-all">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={11} fill="hsl(var(--primary))" className="text-primary" />)}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-semibold text-white shrink-0">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PRICING ─── */
const plans = [
  { name: "Free", price: "$0", period: "/mo", desc: "Perfect for exploring", features: ["5 scans/month", "Basic color extraction", "Typography detection", "3 PDF exports"], popular: false },
  { name: "Pro", price: "$29", period: "/mo", desc: "For power designers", features: ["Unlimited scans", "Full token export", "PDF + JSON/CSS export", "Before/after comparison", "API access", "Priority support"], popular: true },
  { name: "Agency", price: "$99", period: "/mo", desc: "For teams & studios", features: ["Everything in Pro", "Team workspaces", "White-label exports", "Custom integrations", "Dedicated support", "SLA guarantee"], popular: false },
];

function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28 max-w-5xl mx-auto px-4">
      <Reveal>
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-4">Pricing</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Simple, transparent pricing</h2>
          <p className="text-muted-foreground text-sm sm:text-base">Start free. Upgrade when you need more power.</p>
        </div>
      </Reveal>
      <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.1}>
            <motion.div whileHover={{ y: -4 }}
              className={`relative flex flex-col p-6 rounded-2xl border h-full transition-all ${
                plan.popular ? "border-primary/60 bg-primary/5 glow-primary" : "border-border bg-card"
              }`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-[11px] font-semibold rounded-full">Most popular</div>
              )}
              <div className="mb-5">
                <h3 className="text-sm font-semibold text-foreground mb-0.5">{plan.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check size={12} className="text-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${
                    plan.popular ? "bg-primary text-primary-foreground hover:opacity-90" : "bg-white/5 text-foreground border border-border hover:bg-white/10"
                  }`}>
                  Get started
                </motion.button>
              </Link>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─── CTA ─── */
function CTASection() {
  const [email, setEmail] = useState("");
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${ctaBg})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
      <div className="relative max-w-2xl mx-auto px-4 text-center">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">Start scanning any website today</h2>
          <p className="text-muted-foreground mb-8 text-sm sm:text-base">Join 3,200+ designers who use Webimic to understand and rebuild any design system.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com"
              className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
            <Link href="/signup">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="px-5 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-medium glow-primary flex items-center gap-2 whitespace-nowrap">
                <Zap size={14} /> Get started free
              </motion.button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No credit card required · 5 free scans/month</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <img src={logoPath} alt="Webimic" className="h-6 w-auto" />
              <span className="text-sm font-semibold text-foreground">Webimic</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              The AI-powered design intelligence platform. Reverse-engineer any website's design system in seconds.
            </p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Legal", links: ["Privacy", "Terms", "Security"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold text-foreground mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground">© 2024 Webimic. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Built for designers, by designers.</p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <BeforeAfterSection />
      <FeaturesSection />
      <StatsSection />
      <DocShowcase />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}
