import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center gap-4 py-16"
    >
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-cyan-400" />
        <div className="absolute inset-2 animate-spin rounded-full border-2 border-transparent border-b-emerald-400" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        <div className="absolute inset-4 animate-pulse rounded-full bg-cyan-400/20" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-slate-300">Analyzing genomic data…</p>
        <p className="mt-1 text-xs text-slate-500">This may take a few seconds</p>
      </div>
    </motion.div>
  );
}
