import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExplanationCard({ explanation }) {
  const [expandedSections, setExpandedSections] = useState({
    summary: true,
    mechanism: false,
    citations: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const sections = [
    { 
      key: 'summary', 
      icon: '📋', 
      label: 'Summary', 
      content: explanation.summary 
    },
    { 
      key: 'mechanism', 
      icon: '⚙️', 
      label: 'Mechanism', 
      content: explanation.mechanism 
    },
    { 
      key: 'citations', 
      icon: '📚', 
      label: 'Citations', 
      content: explanation.citations,
      isList: true
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden rounded-2xl border border-pharma-border bg-pharma-card shadow-lg"
    >
      <div className="p-6">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400"
        >
          AI-Generated Explanation
        </motion.h2>

        <div className="space-y-2">
          {sections.map((section, index) => (
            <div key={section.key}>
              <motion.button
                onClick={() => toggleSection(section.key)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + index * 0.05 }}
                whileHover={{ scale: 1.01, x: 2 }}
                whileTap={{ scale: 0.99 }}
                className="flex w-full items-center justify-between rounded-xl border border-pharma-border/50 bg-slate-900/40 p-4 text-left transition-colors hover:bg-slate-800/50"
              >
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{ 
                      rotate: expandedSections[section.key] ? [0, 10, -10, 0] : 0,
                      scale: expandedSections[section.key] ? [1, 1.1, 1] : 1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {section.icon}
                  </motion.span>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    {section.label}
                  </h3>
                </div>
                <motion.svg
                  animate={{ rotate: expandedSections[section.key] ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="h-4 w-4 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </motion.button>

              <AnimatePresence>
                {expandedSections[section.key] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-xl border border-t-0 border-pharma-border/50 bg-slate-900/30 p-4">
                      {section.isList ? (
                        section.content.length > 0 ? (
                          <ul className="list-inside list-disc space-y-2">
                            {section.content.map((cite, idx) => (
                              <motion.li 
                                key={idx} 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="text-sm leading-relaxed text-slate-300"
                              >
                                {cite}
                              </motion.li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-slate-500">No citations available</p>
                        )
                      ) : (
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="text-sm leading-relaxed text-slate-300"
                        >
                          {section.content}
                        </motion.p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
