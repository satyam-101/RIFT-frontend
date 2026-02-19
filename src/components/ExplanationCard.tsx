import { motion } from 'framer-motion';
import type { LlmExplanation } from '../types/api';

interface ExplanationCardProps {
  explanation: LlmExplanation;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.15 * i },
  }),
};

export default function ExplanationCard({ explanation }: ExplanationCardProps) {
  const sections = [
    { label: 'Summary', icon: '📋', content: explanation.summary },
    { label: 'Mechanism', icon: '⚙️', content: explanation.mechanism },
    { label: 'Clinical Impact', icon: '🏥', content: explanation.clinical_impact },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          AI-Generated Explanation
        </h2>
        {explanation.success ? (
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
            AI Verified
          </span>
        ) : (
          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-400">
            Fallback
          </span>
        )}
      </div>

      <div className="space-y-4">
        {sections.map((section, i) => (
          <motion.div
            key={section.label}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={sectionVariants}
            className="rounded-xl border border-pharma-border/50 bg-slate-900/40 p-4"
          >
            <div className="mb-2 flex items-center gap-2">
              <span>{section.icon}</span>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {section.label}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{section.content}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
