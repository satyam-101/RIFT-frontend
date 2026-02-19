import { motion } from 'framer-motion';
import type { RiskAssessment, ClinicalRecommendation } from '../types/api';
import { getRiskColor, getSeverityBadge, clampPercentage } from '../utils/format';

interface RiskCardProps {
  risk: RiskAssessment;
  drug: string;
  recommendation: ClinicalRecommendation;
}

export default function RiskCard({ risk, drug, recommendation }: RiskCardProps) {
  const pct = clampPercentage(risk.confidence_score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Risk Assessment
        </h2>
        <span className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-medium text-cyan-300">
          {drug}
        </span>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <span className={`text-2xl font-bold ${getRiskColor(risk.risk_label)}`}>
          {risk.risk_label}
        </span>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${getSeverityBadge(risk.severity)}`}>
          {risk.severity}
        </span>
      </div>

      <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
        <span>Confidence Score</span>
        <span className="font-mono">{pct}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500"
        />
      </div>

      <div className="mt-5 rounded-xl border border-pharma-border bg-slate-900/50 p-4">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">
            {recommendation.guideline_source}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-300">
          {recommendation.recommendation_text}
        </p>
      </div>
    </motion.div>
  );
}
