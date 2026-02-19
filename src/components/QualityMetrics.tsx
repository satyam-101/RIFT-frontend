import { motion } from 'framer-motion';
import type { QualityMetricsData } from '../types/api';

interface QualityMetricsProps {
  metrics: QualityMetricsData;
}

export default function QualityMetrics({ metrics }: QualityMetricsProps) {
  const hasNoMissing = metrics.missing_annotations.length === 0;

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
        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
            metrics.vcf_parsing_success
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/30 bg-red-500/10 text-red-300'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              metrics.vcf_parsing_success ? 'bg-emerald-400' : 'bg-red-400'
            }`}
          />
          VCF Parsing: {metrics.vcf_parsing_success ? 'Success' : 'Failed'}
        </div>

        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
            hasNoMissing
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              hasNoMissing ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          {hasNoMissing
            ? 'All Genes Annotated'
            : `Missing: ${metrics.missing_annotations.join(', ')}`}
        </div>
      </div>
    </motion.div>
  );
}
