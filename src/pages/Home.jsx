import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import UploadForm from '../components/UploadForm';
import RiskCard from '../components/RiskCard';
import ProfileCard from '../components/ProfileCard';
import ExplanationCard from '../components/ExplanationCard';
import QualityMetrics from '../components/QualityMetrics';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import ChatPanel from '../components/ChatPanel';



function formatTimestamp(iso) {
  return new Date(iso).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function AnimatedBorder() {
  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
      <motion.div
        className="absolute inset-0 border-2 border-transparent"
        style={{
          borderImage: 'linear-gradient(90deg, #06b6d4, #10b981, #a855f7, #06b6d4) 1',
        }}
        animate={{
          background: [
            'linear-gradient(90deg, rgba(6,182,212,0) 0%, rgba(6,182,212,0.1) 50%, rgba(6,182,212,0) 100%)',
            'linear-gradient(90deg, rgba(6,182,212,0) 0%, rgba(16,185,129,0.1) 50%, rgba(6,182,212,0) 100%)',
            'linear-gradient(90deg, rgba(6,182,212,0) 0%, rgba(168,85,247,0.1) 50%, rgba(6,182,212,0) 100%)',
            'linear-gradient(90deg, rgba(6,182,212,0) 0%, rgba(6,182,212,0.1) 50%, rgba(6,182,212,0) 100%)'
          ]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </div>
  );
}

function JsonOutput({ data }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pharmaguard-result-${data.patient_id}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="group relative overflow-hidden rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
    >
      <AnimatedBorder />
      
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            JSON Output
          </h2>
          <div className="flex gap-2">
            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              {copied ? (
                <>
                  <motion.svg 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    className="h-3.5 w-3.5 text-emerald-400" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </motion.svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </motion.button>
            <motion.button
              onClick={handleDownload}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download
            </motion.button>
          </div>
        </div>

        <motion.button
          onClick={() => setExpanded(!expanded)}
          whileHover={{ x: 3 }}
          className="mb-2 flex items-center gap-2 text-xs text-slate-500 transition-colors hover:text-cyan-400"
        >
          <motion.svg
            animate={{ rotate: expanded ? 180 : 0 }}
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </motion.svg>
          {expanded ? 'Hide' : 'Show'} JSON data
        </motion.button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <pre className="max-h-96 overflow-auto rounded-xl border border-pharma-border bg-slate-900/80 p-4 text-xs font-mono text-cyan-300">
                {jsonString}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Home({ isDemo, setIsDemo }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const resultsRef = useRef(null);
  const [showUploadGlow, setShowUploadGlow] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    if (isDemo) {
      handleRunDemo();
    }
  }, [isDemo]);

  useEffect(() => {
    if (result || loading) {
      setShowUploadGlow(false);
    }
  }, [result, loading]);

  async function handleSubmit(formData) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${baseUrl}/api/analyze`, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Failed to analyze VCF file');
      }
      
      const data = await response.json();
      setResult(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
      setIsDemo(false);
    }
  }

  function handleRunDemo() {
    setLoading(true);
    setError(null);
    setResult(null);

    setTimeout(() => {
      setResult(DEMO_RESULT);
      setLoading(false);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 1500);
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mb-8 overflow-hidden rounded-2xl border border-pharma-border bg-pharma-card p-6 shadow-lg"
      >
        {showUploadGlow && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            animate={{
              boxShadow: [
                '0 0 20px rgba(6, 182, 212, 0.15)',
                '0 0 40px rgba(6, 182, 212, 0.3)',
                '0 0 20px rgba(6, 182, 212, 0.15)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
        
        <div className="relative">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-1 text-lg font-semibold text-white"
          >
            Upload &amp; Analyze
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-5 text-sm text-slate-400"
          >
            Upload a VCF file and specify the drug to receive a pharmacogenomic risk report.
          </motion.p>
          <UploadForm onSubmit={handleSubmit} isLoading={loading} onRunDemo={handleRunDemo} />
        </div>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            key="error-alert"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="mb-6"
          >
            <ErrorAlert message={error} onDismiss={() => setError(null)} />
          </motion.div>
        )}
      </AnimatePresence>

      {loading && <Loader />}

      {result && (
        <motion.div
          ref={resultsRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center justify-between rounded-xl border border-pharma-border bg-slate-900/50 px-4 py-2.5"
          >
            <div className="flex items-center gap-2">
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-mono text-xs text-slate-500"
              >
                {result.patient_id}
              </motion.span>
              {isDemo && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400"
                >
                  Demo
                </motion.span>
              )}
            </div>
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="text-xs text-slate-500"
            >
              {formatTimestamp(result.timestamp)}
            </motion.span>
          </motion.div>

          <RiskCard
            risk={result.risk_assessment}
            drug={result.drug}
            recommendation={result.clinical_recommendation}
          />

          <ProfileCard profile={result.pharmacogenomic_profile} />

          <ExplanationCard explanation={result.llm_generated_explanation} />

          <QualityMetrics metrics={result.quality_metrics} />

          <JsonOutput data={result} />

          {/* Chat with AI Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center"
          >
            <motion.button
              onClick={() => setChatOpen(true)}
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(6, 182, 212, 0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-3 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-600/10 to-emerald-600/10 px-6 py-3.5 text-sm font-semibold text-cyan-300 shadow-lg shadow-cyan-500/10 transition-all hover:border-cyan-500/50 hover:from-cyan-600/20 hover:to-emerald-600/20"
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-lg"
              >
                🤖
              </motion.span>
              Chat with AI about this report
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>
      )}

      {result && (
        <ChatPanel
          result={result}
          isOpen={chatOpen}
          onClose={() => setChatOpen(false)}
        />
      )}
    </main>
  );
}
