import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useRef } from 'react';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const schema = z.object({
  drug: z.string().min(1, 'Drug name is required').max(200, 'Drug name too long'),
});

type FormValues = z.infer<typeof schema>;

interface UploadFormProps {
  onSubmit: (formData: FormData) => void;
  isLoading: boolean;
}

export default function UploadForm({ onSubmit, isLoading }: UploadFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { drug: '' },
  });

  function validateFile(f: File): boolean {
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

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected && validateFile(selected)) {
      setFile(selected);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && validateFile(dropped)) {
      setFile(dropped);
    }
  }

  function onFormSubmit(data: FormValues) {
    if (!file) {
      setFileError('Please select a VCF file');
      return;
    }
    const fd = new FormData();
    fd.append('vcf', file);
    fd.append('drug', data.drug);
    onSubmit(fd);
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
          dragOver
            ? 'border-cyan-400 bg-cyan-400/5'
            : file
              ? 'border-emerald-500/40 bg-emerald-500/5'
              : 'border-slate-700 bg-slate-900/50 hover:border-slate-500'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".vcf"
          onChange={handleFileChange}
          className="hidden"
        />
        {file ? (
          <div className="space-y-1">
            <span className="text-2xl">📄</span>
            <p className="text-sm font-medium text-emerald-300">{file.name}</p>
            <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
        ) : (
          <div className="space-y-2">
            <span className="text-3xl">📂</span>
            <p className="text-sm text-slate-400">
              Drop your <span className="font-semibold text-cyan-400">.vcf</span> file here or click to browse
            </p>
            <p className="text-xs text-slate-600">Max 5 MB</p>
          </div>
        )}
      </div>
      {fileError && <p className="text-xs text-red-400">{fileError}</p>}

      <div>
        <label htmlFor="drug" className="mb-1.5 block text-sm font-medium text-slate-300">
          Drug Name(s)
        </label>
        <input
          id="drug"
          type="text"
          placeholder="e.g. clopidogrel, warfarin"
          {...register('drug')}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30"
        />
        {errors.drug && <p className="mt-1 text-xs text-red-400">{errors.drug.message}</p>}
        <p className="mt-1 text-xs text-slate-600">Separate multiple drugs with commas</p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:from-cyan-500 hover:to-emerald-500 hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? 'Analyzing…' : 'Analyze Genomic Risk'}
      </button>
    </form>
  );
}
