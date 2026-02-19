export interface DetectedVariant {
  rsid: string;
  gene: string;
  allele: string;
  effect: string;
}

export interface RiskAssessment {
  risk_label: string;
  confidence_score: number;
  severity: string;
}

export interface PharmacogenomicProfile {
  primary_gene: string;
  diplotype: string;
  phenotype: string;
  detected_variants: DetectedVariant[];
}

export interface ClinicalRecommendation {
  dose_adjustment: string;
  note: string;
}

export interface LlmExplanation {
  summary: string;
  mechanism: string;
  citations: string[];
}

export interface QualityMetricsData {
  vcf_parsing_success: boolean;
  missing_annotations: string[];
}

export interface AnalyzeResponse {
  patient_id: string;
  drug: string;
  timestamp: string;
  risk_assessment: RiskAssessment;
  pharmacogenomic_profile: PharmacogenomicProfile;
  clinical_recommendation: ClinicalRecommendation;
  llm_generated_explanation: LlmExplanation;
  quality_metrics: QualityMetricsData;
}

export interface ApiError {
  error: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatContext {
  patient_id: string;
  drug: string;
  primary_gene: string;
  diplotype: string;
  phenotype: string;
  risk_label: string;
  severity: string;
  confidence_score: number;
  dose_adjustment: string;
  note: string;
  detected_variants: string;
}

export interface ChatResponse {
  reply: string;
  success: boolean;
}
