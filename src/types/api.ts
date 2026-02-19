export interface DetectedVariant {
  rsid: string;
  gene: string;
  star: string;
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
  guideline_source: string;
  recommendation_text: string;
}

export interface LlmExplanation {
  summary: string;
  mechanism: string;
  clinical_impact: string;
  success: boolean;
}

export interface QualityMetricsData {
  vcf_parsing_success: boolean;
  genes_detected: number;
  llm_success: boolean;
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
