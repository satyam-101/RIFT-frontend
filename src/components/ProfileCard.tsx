import { motion } from 'framer-motion';
import type { PharmacogenomicProfile } from '../types/api';

interface ProfileCardProps {
  profile: PharmacogenomicProfile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
    >
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
        Pharmacogenomic Profile
      </h2>

      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-900/60 p-3">
          <p className="text-xs text-slate-500">Primary Gene</p>
          <p className="mt-1 text-lg font-bold text-cyan-300">{profile.primary_gene}</p>
        </div>
        <div className="rounded-xl bg-slate-900/60 p-3">
          <p className="text-xs text-slate-500">Diplotype</p>
          <p className="mt-1 text-lg font-bold text-white">{profile.diplotype}</p>
        </div>
        <div className="rounded-xl bg-slate-900/60 p-3">
          <p className="text-xs text-slate-500">Phenotype</p>
          <p className="mt-1 text-sm font-semibold text-emerald-300">{profile.phenotype}</p>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Detected Variants
        </h3>
        <div className="overflow-hidden rounded-xl border border-pharma-border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pharma-border bg-slate-900/80">
                <th className="px-4 py-2.5 text-xs font-medium text-slate-400">rsID</th>
                <th className="px-4 py-2.5 text-xs font-medium text-slate-400">Gene</th>
                <th className="px-4 py-2.5 text-xs font-medium text-slate-400">Star Allele</th>
              </tr>
            </thead>
            <tbody>
              {profile.detected_variants.map((v, i) => (
                <tr
                  key={v.rsid}
                  className={`border-b border-pharma-border/50 transition-colors hover:bg-slate-800/50 ${
                    i % 2 === 0 ? 'bg-slate-900/30' : ''
                  }`}
                >
                  <td className="px-4 py-2 font-mono text-xs text-cyan-300">{v.rsid}</td>
                  <td className="px-4 py-2 text-xs text-slate-300">{v.gene}</td>
                  <td className="px-4 py-2 text-xs text-slate-300">{v.star}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
