import { motion } from 'framer-motion';

const RISK_CONFIG = {
  safe: {
    color: 'emerald',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    label: 'Safe',
    icon: '✓',
    glow: 'shadow-[0_0_30px_rgba(16,185,129,0.3)]'
  },
  'adjust dosage': {
    color: 'amber',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    label: 'Adjust Dosage',
    icon: '⚠',
    glow: 'shadow-[0_0_30px_rgba(245,158,11,0.3)]'
  },
  toxic: {
    color: 'red',
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    badge: 'bg-red-500/20 text-red-300 border-red-500/30',
    label: 'Toxic',
    icon: '✕',
    glow: 'shadow-[0_0_30px_rgba(239,68,68,0.3)]'
  },
  ineffective: {
    color: 'purple',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    label: 'Ineffective',
    icon: '✕',
    glow: 'shadow-[0_0_30px_rgba(168,85,247,0.3)]'
  }
};

function getRiskConfig(riskLabel) {
  const normalized = riskLabel.toLowerCase();
  if (normalized.includes('safe') || normalized.includes('normal') || normalized.includes('low')) {
    return RISK_CONFIG.safe;
  }
  if (normalized.includes('adjust') || normalized.includes('moderate') || normalized.includes('caution')) {
    return RISK_CONFIG['adjust dosage'];
  }
  if (normalized.includes('toxic') || normalized.includes('high') || normalized.includes('danger')) {
    return RISK_CONFIG.toxic;
  }
  if (normalized.includes('ineffective') || normalized.includes('poor')) {
    return RISK_CONFIG.ineffective;
  }
  return RISK_CONFIG['adjust dosage'];
}

function getSeverityBadge(severity) {
  const normalized = severity.toLowerCase();
  if (normalized.includes('low') || normalized.includes('minor')) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
  if (normalized.includes('moderate') || normalized.includes('medium')) return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  if (normalized.includes('high') || normalized.includes('major') || normalized.includes('critical')) return 'bg-red-500/20 text-red-300 border-red-500/30';
  return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
}

function clampPercentage(value) {
  const normalized = value > 1 ? value : value * 100;
  return Math.min(100, Math.max(0, Math.round(normalized)));
}

const colorMap = {
  emerald: { from: 'from-emerald-500', to: 'to-emerald-400' },
  amber: { from: 'from-amber-500', to: 'to-amber-400' },
  red: { from: 'from-red-500', to: 'to-red-400' },
  purple: { from: 'from-purple-500', to: 'to-purple-400' }
};

export default function RiskCard({ risk, drug, recommendation }) {
  const config = getRiskConfig(risk.risk_label);
  const pct = clampPercentage(risk.confidence_score);
  const colors = colorMap[config.color] || colorMap.amber;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-2xl border ${config.border} ${config.bg} p-6 shadow-lg ${config.glow}`}
    >
      <motion.div
        className="absolute inset-0 opacity-0"
        animate={{ opacity: [0, 0.05, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className={`absolute inset-0 bg-gradient-to-r ${colors.from} ${colors.to} opacity-10`} />
      </motion.div>

      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm font-semibold uppercase tracking-wider text-slate-400"
          >
            Risk Assessment
          </motion.h2>
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-medium text-cyan-300"
          >
            {drug}
          </motion.span>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
            className={`flex h-14 w-14 items-center justify-center rounded-xl ${config.bg} border ${config.border}`}
          >
            <motion.span 
              className={`text-2xl ${config.text}`}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {config.icon}
            </motion.span>
          </motion.div>
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className={`text-2xl font-bold ${config.text}`}
            >
              {config.label}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className={`ml-2 rounded-full border px-2.5 py-0.5 text-xs font-medium ${getSeverityBadge(risk.severity)}`}
            >
              {risk.severity}
            </motion.span>
          </div>
        </div>

        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span>Confidence Score</span>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="font-mono"
          >
            {pct}%
          </motion.span>
        </div>
        
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`h-full rounded-full bg-gradient-to-r ${colors.from} ${colors.to}`}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-5 rounded-xl border border-pharma-border bg-slate-900/50 p-4"
        >
          <div className="mb-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Dose Adjustment</h3>
          </div>
          <p className="mb-3 text-sm leading-relaxed text-slate-300">
            {recommendation.dose_adjustment}
          </p>
          <p className="text-xs leading-relaxed text-slate-400">
            {recommendation.note}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
