import { motion } from "framer-motion";

export default function RadarScan({ progress = 0, size = 200 }) {
  const r = size / 2 - 10;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="2"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </svg>

      {[0.3, 0.55, 0.8].map((ratio, i) => (
        <svg key={i} width={size * ratio} height={size * ratio} className="absolute inset-0 m-auto">
          <circle
            cx={(size * ratio) / 2}
            cy={(size * ratio) / 2}
            r={(size * ratio) / 2 - 1}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="1"
          />
        </svg>
      ))}

      <motion.div
        className="absolute"
        style={{ transformOrigin: "center", width: size, height: size }}
        animate={{ rotate: 360 }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
      >
        <div
          className="absolute"
          style={{
            top: 0,
            left: size / 2,
            width: 2,
            height: size / 2,
            background: "linear-gradient(to top, transparent, hsl(var(--primary) / 0.6))",
            transformOrigin: "bottom center",
          }}
        />
      </motion.div>

      <div className="relative z-10 text-center">
        <span className="text-2xl font-bold text-foreground">{Math.round(progress)}%</span>
        <p className="text-[10px] text-muted-foreground mt-0.5">Scanning</p>
      </div>
    </div>
  );
}
