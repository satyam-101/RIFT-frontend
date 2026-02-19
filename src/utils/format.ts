export function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function getRiskColor(label: string): string {
  const normalized = label.toLowerCase();
  if (normalized.includes('safe') || normalized.includes('normal') || normalized.includes('low')) return 'text-emerald-400';
  if (normalized.includes('adjust') || normalized.includes('moderate') || normalized.includes('caution')) return 'text-amber-400';
  if (normalized.includes('toxic') || normalized.includes('high') || normalized.includes('danger')) return 'text-red-400';
  if (normalized.includes('ineffective') || normalized.includes('poor')) return 'text-purple-400';
  return 'text-slate-400';
}

export function getRiskBg(label: string): string {
  const normalized = label.toLowerCase();
  if (normalized.includes('safe') || normalized.includes('normal') || normalized.includes('low')) return 'bg-emerald-500/15 border-emerald-500/30';
  if (normalized.includes('adjust') || normalized.includes('moderate') || normalized.includes('caution')) return 'bg-amber-500/15 border-amber-500/30';
  if (normalized.includes('toxic') || normalized.includes('high') || normalized.includes('danger')) return 'bg-red-500/15 border-red-500/30';
  if (normalized.includes('ineffective') || normalized.includes('poor')) return 'bg-purple-500/15 border-purple-500/30';
  return 'bg-slate-500/15 border-slate-500/30';
}

export function getSeverityBadge(severity: string): string {
  const normalized = severity.toLowerCase();
  if (normalized.includes('low') || normalized.includes('minor')) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
  if (normalized.includes('moderate') || normalized.includes('medium')) return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
  if (normalized.includes('high') || normalized.includes('major') || normalized.includes('critical')) return 'bg-red-500/20 text-red-300 border-red-500/30';
  return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
}

export function clampPercentage(value: number): number {
  const normalized = value > 1 ? value : value * 100;
  return Math.min(100, Math.max(0, Math.round(normalized)));
}
