import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const DRUG_OPTIONS = [
  'clopidogrel', 'warfarin', 'codeine', 'tramadol', 'tamoxifen',
  'fluorouracil', 'capecitabine', 'irinotecan', 'abacavir', 'allopurinol',
  'carbamazepine', 'phenytoin', 'voriconazole', 'atovaquone', 'citalopram',
  'escitalopram', 'amitriptyline', 'clomipramine', 'desipramine', 'nortriptyline',
  'metoprolol', 'carvedilol', 'propranolol', 'simvastatin', 'atorvastatin',
  'pravastatin', 'rosuvastatin', 'lansoprazole', 'omeprazole', 'pantoprazole',
  'esomeprazole', 'rabeprazole', 'dexlansoprazole', 'metoclopramide', 'ondansetron'
];

const SAMPLE_FILES = [
  { name: 'sample_normal.vcf', description: 'Normal metabolizer profile' },
  { name: 'sample_poor_metabolizer.vcf', description: 'Poor metabolizer profile' },
  { name: 'sample_ultrarapid.vcf', description: 'Ultrarapid metabolizer profile' }
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function UploadForm({ onSubmit, isLoading, onRunDemo }) {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [drugInput, setDrugInput] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSampleFiles, setShowSampleFiles] = useState(false);
  const fileInputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredDrugs = DRUG_OPTIONS.filter(drug => 
    drug.toLowerCase().includes(drugInput.toLowerCase()) &&
    !selectedDrugs.includes(drug)
  ).slice(0, 8);

  function validateFile(f) {
    if (!f.name.endsWith('.vcf')) {
      setFileError('Only .vcf files are accepted');
      return false;
    }
    if (f.size > MAX_FILE_SIZE) {
      setFileError('File must be under 5 MB');
      return false;
    }
    setFileError(null);
    return true;
  }

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (selected && validateFile(selected)) {
      setFile(selected);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && validateFile(dropped)) {
      setFile(dropped);
    }
  }

  function addDrug(drug) {
    if (drug && !selectedDrugs.includes(drug)) {
      setSelectedDrugs([...selectedDrugs, drug]);
    }
    setDrugInput('');
    setShowDropdown(false);
  }

  function removeDrug(drugToRemove) {
    setSelectedDrugs(selectedDrugs.filter(d => d !== drugToRemove));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && drugInput.trim()) {
      e.preventDefault();
      addDrug(drugInput.trim().toLowerCase());
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!file) {
      setFileError('Please select a VCF file');
      return;
    }
    if (selectedDrugs.length === 0) {
      return;
    }
    const fd = new FormData();
    fd.append('vcf', file);
    fd.append('drug', selectedDrugs.join(','));
    onSubmit(fd);
  }

  function handleSampleFileSelect(sampleFile) {
    const mockFile = new File([''], sampleFile.name, { type: 'text/vcf' });
    setFile(mockFile);
    setShowSampleFiles(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      

      <AnimatePresence>
        {showSampleFiles && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-xl border border-pharma-border bg-slate-900/50 p-4"
          >
            <p className="mb-3 text-xs font-medium text-slate-400 uppercase tracking-wider">
              Select a sample VCF file for demo
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {SAMPLE_FILES.map((sample, i) => (
                <motion.button
                  key={sample.name}
                  type="button"
                  onClick={() => handleSampleFileSelect(sample)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02, borderColor: 'rgba(6, 182, 212, 0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-lg border border-pharma-border bg-slate-800/50 p-3 text-left transition-colors"
                >
                  <p className="text-sm font-medium text-cyan-300">{sample.name}</p>
                  <p className="text-xs text-slate-500">{sample.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        animate={{
          borderColor: dragOver ? '#22d3ee' : (file ? '#34d399' : '#334155'),
          backgroundColor: dragOver ? 'rgba(34, 211, 238, 0.05)' : (file ? 'rgba(52, 211, 153, 0.05)' : 'rgba(15, 23, 42, 0.5)'),
          scale: dragOver ? 1.01 : 1
        }}
        transition={{ duration: 0.2 }}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".vcf"
          onChange={handleFileChange}
          className="hidden"
        />
        <AnimatePresence mode="wait">
          {file ? (
            <motion.div
              key="file-selected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-1"
            >
              <motion.span 
                className="text-2xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                📄
              </motion.span>
              <p className="text-sm font-medium text-emerald-300">{file.name}</p>
              <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
              <motion.button
                type="button"
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                whileHover={{ scale: 1.1, color: '#f87171' }}
                whileTap={{ scale: 0.9 }}
                className="mt-2 text-xs text-slate-500"
              >
                Remove file
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="file-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              <motion.span
                className="text-3xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                📂
              </motion.span>
              <p className="text-sm text-slate-400">
                Drop your <span className="font-semibold text-cyan-400">.vcf</span> file here or click to browse
              </p>
              <p className="text-xs text-slate-600">Max 5 MB</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      {fileError && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-400"
        >
          {fileError}
        </motion.p>
      )}

      <div ref={dropdownRef} className="relative">
        <label className="mb-1.5 block text-sm font-medium text-slate-300">
          Drug Name(s)
        </label>
        <motion.div 
          className="flex flex-wrap gap-2 rounded-xl border border-slate-700 bg-slate-900 p-2"
          animate={{
            borderColor: showDropdown ? '#06b6d4' : '#334155',
            boxShadow: showDropdown ? '0 0 0 1px rgba(6, 182, 212, 0.3)' : 'none'
          }}
          transition={{ duration: 0.2 }}
        >
          <AnimatePresence>
            {selectedDrugs.map((drug, i) => (
              <motion.span
                key={drug}
                initial={{ opacity: 0, scale: 0.8, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1 rounded-lg bg-cyan-500/20 px-3 py-1.5 text-sm text-cyan-300"
              >
                {drug}
                <motion.button
                  type="button"
                  onClick={() => removeDrug(drug)}
                  whileHover={{ scale: 1.2, backgroundColor: 'rgba(239, 68, 68, 0.3)' }}
                  whileTap={{ scale: 0.8 }}
                  className="ml-1 rounded-full p-0.5 text-cyan-400"
                >
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </motion.span>
            ))}
          </AnimatePresence>
          <input
            type="text"
            value={drugInput}
            onChange={(e) => { setDrugInput(e.target.value); setShowDropdown(true); }}
            onFocus={() => setShowDropdown(true)}
            onKeyDown={handleKeyDown}
            placeholder={selectedDrugs.length === 0 ? "Search or type a drug name..." : ""}
            className="flex-1 min-w-[120px] bg-transparent px-2 py-1.5 text-sm text-white placeholder-slate-500 outline-none"
          />
        </motion.div>
        
        <AnimatePresence>
          {showDropdown && filteredDrugs.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-slate-700 bg-slate-900 shadow-xl"
            >
              {filteredDrugs.map((drug, i) => (
                <motion.button
                  key={drug}
                  type="button"
                  onClick={() => addDrug(drug)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ 
                    backgroundColor: 'rgba(6, 182, 212, 0.2)',
                    x: 5
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-2.5 text-left text-sm text-slate-300"
                >
                  {drug}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        {selectedDrugs.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-1 text-xs text-slate-600"
          >
            Search from 40+ supported drugs or type custom drug name
          </motion.p>
        )}
      </div>

      <motion.button
        type="submit"
        disabled={isLoading || selectedDrugs.length === 0}
        whileHover={!isLoading && selectedDrugs.length > 0 ? { 
          scale: 1.01,
          boxShadow: '0 0 30px rgba(6, 182, 212, 0.4)'
        } : {}}
        whileTap={!isLoading && selectedDrugs.length > 0 ? { scale: 0.99 } : {}}
        className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:from-cyan-500 hover:to-emerald-500 hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <motion.span
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            translateX: ['100%', '-100%']
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 3
          }}
        />
        <span className="relative">
          {isLoading ? (
            <motion.span
              className="flex items-center justify-center gap-2"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block h-4 w-4"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </motion.span>
              Analyzing...
            </motion.span>
          ) : (
            'Analyze Genomic Risk'
          )}
        </span>
      </motion.button>
    </form>
  );
}
