import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const features = [
  {
    icon: '🧬',
    title: 'VCF Analysis',
    description: 'Upload genetic data in VCF format for comprehensive pharmacogenomic analysis'
  },
  {
    icon: '💊',
    title: 'Drug Safety',
    description: 'Assess risk levels for prescribed medications based on genetic profile'
  },
  {
    icon: '📊',
    title: 'Detailed Reports',
    description: 'Get actionable recommendations with AI-powered explanations'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 14
    }
  }
};

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={itemVariants}
      whileHover={{ 
        scale: 1.03,
        y: -8,
        transition: { type: 'spring', stiffness: 350, damping: 18 }
      }}
      className="group relative overflow-hidden rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-emerald-500/5 opacity-0 transition-all duration-500 group-hover:opacity-100" />
      
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl transition-all duration-700 group-hover:bg-cyan-500/25" />
      
      <motion.span
        className="relative mb-4 block text-4xl"
        whileHover={{ scale: 1.15, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        {feature.icon}
      </motion.span>
      
      <h3 className="relative mb-2 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-cyan-300">
        {feature.title}
      </h3>
      
      <p className="relative text-sm text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
        {feature.description}
      </p>

      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-500 to-emerald-500"
        initial={{ width: 0 }}
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  );
}

function AnimatedTitle() {
  const words = [
    { text: 'Welcome', highlight: false },
    { text: 'to', highlight: false },
    { text: 'Pharma', highlight: true },
    { text: 'Guard', highlight: true }
  ];

  return (
    <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 50, rotateX: -80 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ 
            type: 'spring',
            stiffness: 120,
            damping: 14,
            delay: 0.3 + i * 0.1
          }}
          className={`inline-block mr-4 ${word.highlight ? 'text-cyan-400' : ''}`}
          style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        >
          {word.text}
        </motion.span>
      ))}
    </h1>
  );
}

function FloatingParticle({ style, delay }) {
  return (
    <motion.div
      className="absolute rounded-full bg-cyan-400/30"
      style={style}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        opacity: [0, 0.8, 0],
        scale: [0.5, 1.2, 0.5]
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay: delay,
        ease: 'easeInOut'
      }}
    />
  );
}

function DNAHelix() {
  return (
    <svg className="absolute right-10 top-1/4 h-48 w-8 opacity-20" viewBox="0 0 32 200">
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 40, 80, 120, 160].map((y, i) => (
          <g key={i}>
            <motion.circle
              cx={16 + Math.sin(i) * 12}
              cy={y}
              r="3"
              fill="#06b6d4"
              animate={{ cx: [16 + Math.sin(i) * 12, 16 - Math.sin(i) * 12, 16 + Math.sin(i) * 12] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
            />
            <motion.circle
              cx={16 - Math.sin(i) * 12}
              cy={y + 20}
              r="3"
              fill="#10b981"
              animate={{ cx: [16 - Math.sin(i) * 12, 16 + Math.sin(i) * 12, 16 - Math.sin(i) * 12] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 + 0.1 }}
            />
            <line x1={16 + Math.sin(i) * 12} y1={y} x2={16 - Math.sin(i) * 12} y2={y + 20} stroke="#1e293b" strokeWidth="1" />
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

export default function LandingPage({ onGetStarted }) {
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef(null);
  const isInView = useInView(buttonRef, { once: true });

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    style: {
      left: `${5 + (i * 8)}%`,
      top: `${10 + (i * 7)}%`,
      width: 4,
      height: 4,
    },
    delay: i * 0.5
  }));

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/15 via-slate-950 to-slate-950" />
        
        {mounted && (
          <>
            <DNAHelix />
            {particles.map((p) => (
              <FloatingParticle key={p.id} style={p.style} delay={p.delay} />
            ))}
          </>
        )}

        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMCIgZmlsbC1vcGFjaXR5PSIwLjAzIj48cGF0aCBkPSJNMzAgMzBoMzB2MzBIMzB6TTAgMzBoMzB2MzBIMTB6TTMwIDEwaDZ2NjBIMzB6TTEwIDEwaDZ2NjBIMTB6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-15" />
      </div>

      <header className="relative z-10 mx-auto max-w-6xl px-6 py-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          className="flex items-center gap-3"
        >
          <motion.span
            className="text-3xl"
            animate={{ 
              rotate: [0, 8, -8, 0],
              scale: [1, 1.15, 1]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            🧬
          </motion.span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Pharma<span className="text-cyan-400">Guard</span>
            </h1>
            <p className="text-xs tracking-wide text-slate-400">
              Pharmacogenomic Risk Prediction System
            </p>
          </div>
        </motion.div>
      </header>

      <section className="relative z-10">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-32">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            

            <AnimatedTitle />
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="mx-auto mb-10 text-lg text-slate-300 sm:text-xl"
            >
              Personalized Pharmacogenomic Risk Prediction
            </motion.p>

            <motion.button
              ref={buttonRef}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.1 }}
              whileHover={{ 
                scale: 1.03,
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onGetStarted}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-cyan-500/20 transition-all hover:from-cyan-500 hover:to-emerald-500"
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full"
                animate={{ x: ['100%', '-100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
              />
              
              <span className="relative flex items-center gap-2">
                <span>Get Started</span>
                <motion.svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </span>

              <motion.div
                className="absolute inset-0 rounded-2xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="absolute inset-0 animate-ping rounded-2xl border-2 border-cyan-300/40" />
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </motion.div>
      </section>

      <footer className="relative z-10 border-t border-pharma-border py-8">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-slate-500"
          >
            Built for RIFT 2026 | Pharmacogenomics Track
          </motion.p>
        </div>
      </footer>
    </div>
  );
}
