import { motion } from 'framer-motion';
import type { QualityMetricsData } from '../types/api';

interface QualityMetricsProps {
  metrics: QualityMetricsData;
}

export default function QualityMetrics({ metrics }: QualityMetricsProps) {
  const items = [
    {
      label: 'VCF Parsing',
      ok: metrics.vcf_parsing_success,
      detail: metrics.vcf_parsing_success ? 'Success' : 'Failed',
    },
    {
      label: 'Genes Detected',
      ok: metrics.genes_detected > 0,
      detail: String(metrics.genes_detected),
    },
    {
      label: 'LLM Analysis',
      ok: metrics.llm_success,
      detail: metrics.llm_success ? 'Success' : 'Fallback',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
    >
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        Quality Metrics
      </h2>
      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
              item.ok
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.ok ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            {item.label}: {item.detail}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
