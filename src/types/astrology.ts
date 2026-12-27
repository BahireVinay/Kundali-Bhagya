export type Language = 'en' | 'mr';

export interface PersonDetails {
  name: string;
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM
  pob: string; // City / State
}

export interface DeducedProfile {
  rashiEn: string;
  rashiMr: string;
  rashiLordEn: string;
  rashiLordMr: string;
  nakshatraEn: string;
  nakshatraMr: string;
  pada: number;
  nadiEn: string;
  nadiMr: string;
  nadiGroup: string;
  ganaEn: string;
  ganaMr: string;
  yoniEn: string;
  yoniMr: string;
  varnaEn: string;
  varnaMr: string;
}

export interface KootaResult {
  key: string;
  nameEn: string;
  nameMr: string;
  maxPoints: number;
  obtainedPoints: number;
  statusEn: string;
  statusMr: string;
  descriptionEn: string;
  descriptionMr: string;
  detailEn: string;
  detailMr: string;
}

export type MatchClassification = 'poor' | 'fair' | 'good' | 'excellent';

export interface CompatibilityAnalysis {
  totalScore: number;
  maxScore: number;
  percentage: number;
  classification: MatchClassification;
  classificationTextEn: string;
  classificationTextMr: string;
  groomProfile: DeducedProfile;
  brideProfile: DeducedProfile;
  kootas: {
    varna: KootaResult;
    vashya: KootaResult;
    tara: KootaResult;
    yoni: KootaResult;
    grahaMaitri: KootaResult;
    gana: KootaResult;
    bhakoot: KootaResult;
    nadi: KootaResult;
  };
  bhakootDoshaPresent: boolean;
  bhakootDoshaCancelled: boolean;
  bhakootCancellationReasonEn: string;
  bhakootCancellationReasonMr: string;
  nadiDoshaPresent: boolean;
  nadiDoshaCancelled: boolean;
  nadiCancellationReasonEn: string;
  nadiCancellationReasonMr: string;
  spiritualRemediesEn: string[];
  spiritualRemediesMr: string[];
  medicalAdviceEn: string[];
  medicalAdviceMr: string[];
  overallVerdictEn: string;
  overallVerdictMr: string;
}
