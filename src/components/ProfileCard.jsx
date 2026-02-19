import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProfileCard({ profile }) {
  const [expandedSections, setExpandedSections] = useState({
    variants: true,
    details: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-2xl border border-pharma-border bg-pharma-card shadow-lg"
    >
      <div className="p-6">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          Pharmacogenomic Profile
        </motion.h2>

        <div className="mb-5 grid grid-cols-3 gap-3">
          {[
            { label: 'Primary Gene', value: profile.primary_gene, color: 'text-cyan-300' },
            { label: 'Diplotype', value: profile.diplotype, color: 'text-white' },
            { label: 'Phenotype', value: profile.phenotype, color: 'text-emerald-300' }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="cursor-pointer rounded-xl bg-slate-900/60 p-3 transition-colors hover:bg-slate-800/60"
            >
              <p className="text-xs text-slate-500">{item.label}</p>
              <p className={`mt-1 text-lg font-bold ${item.color}`}>{item.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="space-y-2">
          <AccordionSection
            isOpen={expandedSections.variants}
            onToggle={() => toggleSection('variants')}
            delay={0.3}
          >
            <div className="flex items-center gap-2">
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                🧬
              </motion.span>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Detected Variants ({profile.detected_variants.length})
              </h3>
            </div>
          </AccordionSection>

          <AnimatePresence>
            {expandedSections.variants && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="overflow-hidden rounded-xl border border-pharma-border">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-pharma-border bg-slate-900/80">
                        <th className="px-4 py-2.5 text-xs font-medium text-slate-400">rsID</th>
                        <th className="px-4 py-2.5 text-xs font-medium text-slate-400">Gene</th>
                        <th className="px-4 py-2.5 text-xs font-medium text-slate-400">Allele</th>
                        <th className="px-4 py-2.5 text-xs font-medium text-slate-400">Effect</th>
                      </tr>
                    </thead>
                    <tbody>
                      {profile.detected_variants.map((v, i) => (
                        <motion.tr
                          key={v.rsid}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className={`border-b border-pharma-border/50 transition-colors hover:bg-slate-800/50 ${
                            i % 2 === 0 ? 'bg-slate-900/30' : ''
                          }`}
                        >
                          <td className="px-4 py-2 font-mono text-xs text-cyan-300">{v.rsid}</td>
                          <td className="px-4 py-2 text-xs text-slate-300">{v.gene}</td>
                          <td className="px-4 py-2 text-xs text-slate-300">{v.allele}</td>
                          <td className="px-4 py-2 text-xs text-slate-300">{v.effect}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AccordionSection
            isOpen={expandedSections.details}
            onToggle={() => toggleSection('details')}
            delay={0.35}
          >
            <div className="flex items-center gap-2">
              <span>📋</span>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Profile Details
              </h3>
            </div>
          </AccordionSection>

          <AnimatePresence>
            {expandedSections.details && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="rounded-xl border border-t-0 border-pharma-border/50 bg-slate-900/40 p-4">
                  <div className="space-y-3 text-sm">
                    {[
                      { label: 'Primary Gene', value: profile.primary_gene, color: 'text-white' },
                      { label: 'Diplotype', value: profile.diplotype, color: 'text-white font-mono' },
                      { label: 'Phenotype', value: profile.phenotype, color: 'text-emerald-300' },
                      { label: 'Variants Found', value: profile.detected_variants.length, color: 'text-cyan-300' }
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex justify-between"
                      >
                        <span className="text-slate-400">{item.label}:</span>
                        <span className={item.color}>{item.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function AccordionSection({ isOpen, onToggle, delay, children }) {
  return (
    <motion.button
      onClick={onToggle}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="flex w-full items-center justify-between rounded-xl border border-pharma-border/50 bg-slate-900/40 p-4 text-left transition-colors hover:bg-slate-800/50"
    >
      {children}
      <motion.svg
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.2 }}
        className="h-4 w-4 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </motion.svg>
    </motion.button>
  );
}
