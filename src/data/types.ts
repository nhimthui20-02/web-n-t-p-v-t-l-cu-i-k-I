export type DifficultyLevel = 'nhan_biet' | 'thong_hieu' | 'van_dung' | 'van_dung_cao';

export type DiagramId =
  | 'wave_motion_abcde'
  | 'tuning_fork_sound'
  | 'spring_longitudinal'
  | 'spring_zoom_wavelength'
  | 'oscilloscope_9_4';

export interface McqQuestion {
  id: string;
  level: DifficultyLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  wrongExplanations: [string, string, string, string];
  diagramId?: DiagramId;
  source?: string;
}

export type EssayType = 'fill_blank' | 'matching' | 'calculation' | 'open_concept';

export interface FillBlankItem {
  key: string;
  promptBefore: string;
  promptAfter: string;
  acceptedAnswers: string[];
  referenceAnswer: string;
  hint: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  rightId: string;
  rightText: string;
}

export interface EssayQuestion {
  id: string;
  title: string;
  type: EssayType;
  topic: string;
  prompt: string;
  source?: string;
  diagramId?: DiagramId;
  fillBlanks?: FillBlankItem[];
  matchingPairs?: MatchingPair[];
  referenceAnswer: string;
  detailedSteps: string[];
  // Used for calculation & open_concept grading
  expectedNumbers?: {
    label: string;
    value: number;
    unit: string;
    altValue?: number;
    altUnit?: string;
    tolerancePercent?: number;
  }[];
  conceptGroups?: {
    label: string;
    keywords: string[];
  }[];
}

export interface ExamResultRecord {
  id: string;
  studentName: string;
  className: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  rating: string;
  durationSeconds: number;
  submittedAt: string;
  levelBreakdown: {
    nhanBiet: { correct: number; total: number };
    thongHieu: { correct: number; total: number };
    vanDung: { correct: number; total: number };
    vanDungCao: { correct: number; total: number };
  };
}

export const LEVEL_LABELS: Record<DifficultyLevel, string> = {
  nhan_biet: 'Nhận biết',
  thong_hieu: 'Thông hiểu',
  van_dung: 'Vận dụng',
  van_dung_cao: 'Vận dụng cao',
};
