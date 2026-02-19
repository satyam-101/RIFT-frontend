import { useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import type { AnalyzeResponse } from '../types/api';
import { analyzeVCF } from '../services/api';
import { formatTimestamp } from '../utils/format';
import UploadForm from '../components/UploadForm';
import RiskCard from '../components/RiskCard';
import ProfileCard from '../components/ProfileCard';
import ExplanationCard from '../components/ExplanationCard';
import QualityMetrics from '../components/QualityMetrics';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';

export default function Home() {
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeVCF(formData);
      setResult(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-8 rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg pulse-glow">
        <h2 className="mb-1 text-lg font-semibold text-white">Upload &amp; Analyze</h2>
        <p className="mb-5 text-sm text-slate-400">
          Upload a VCF file and specify the drug to receive a pharmacogenomic risk report.
        </p>
        <UploadForm onSubmit={handleSubmit} isLoading={loading} />
      </div>

      <AnimatePresence>
        {error && (
          <div key="error-alert" className="mb-6">
            <ErrorAlert message={error} onDismiss={() => setError(null)} />
          </div>
        )}
      </AnimatePresence>

      {loading && <Loader />}

      {result && (
        <div ref={resultsRef} className="space-y-6">
          <div className="flex items-center justify-between rounded-xl border border-pharma-border bg-slate-900/50 px-4 py-2.5">
            <span className="font-mono text-xs text-slate-500">{result.patient_id}</span>
            <span className="text-xs text-slate-500">{formatTimestamp(result.timestamp)}</span>
          </div>

          <RiskCard
            risk={result.risk_assessment}
            drug={result.drug}
            recommendation={result.clinical_recommendation}
          />

          <ProfileCard profile={result.pharmacogenomic_profile} />

          <ExplanationCard explanation={result.llm_generated_explanation} />

          <QualityMetrics metrics={result.quality_metrics} />
        </div>
      )}
    </main>
  );
}
