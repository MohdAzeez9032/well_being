export type Category = 'Cancer' | 'TB';

export interface QuizQuestion {
  id: string;
  category: Category;
  statement: string;
  options: ['Fact', 'Myth'];
  answer: number; // 0 for Fact, 1 for Myth
  explanation: string;
  source: {
    label: string;
    url: string;
    organization: string;
  };
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  category: Category;
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
}

export type ResourceCategory = 'TB' | 'Cancer' | 'Integrated';
export type VerificationStatus = 'verified' | 'review_due';

export interface HealthcareResource {
  id: string;
  name: string;
  category: ResourceCategory;
  facilityType: string;
  address: string;
  city: string;
  region: string;
  country: string;
  phone: string;
  website?: string;
  services: string[];
  source: string;
  sourceUrl: string;
  lastVerified: string;
  verificationStatus: VerificationStatus;
  notes?: string;
}

export interface WorkshopRecord {
  id: string;
  title: string;
  date: string;
  location: string;
  region: string;
  attendees: number;
  topics: string[];
  languages: string[];
  preAssessmentScore: number; // Percentage
  postAssessmentScore: number; // Percentage
  verifiedBy: string;
  verificationHash: string;
}

export interface KnowledgeMetric {
  topic: string;
  category: Category;
  preScore: number;
  postScore: number;
  cohortSize: number;
  assessmentDate: string;
}
