import { PRACTICE_QUESTIONS } from '../data/practiceQuestions';
import { ESSAY_QUESTIONS } from '../data/essayQuestions';
import type { ExamResultRecord } from '../data/types';

export interface StudentProgress {
  studentName: string;
  className: string;
  practiceAnswers: Record<string, number>; // questionId -> selected option index
  essayCompleted: Record<string, 'correct' | 'partial'>;
  lastExamResult: {
    record: ExamResultRecord;
    answers: Record<string, number>;
  } | null;
}

const PROGRESS_KEY = 'physics_master_progress_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: '',
  className: '',
  practiceAnswers: {},
  essayCompleted: {},
  lastExamResult: null,
};

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      className: typeof parsed.className === 'string' ? parsed.className : '',
      practiceAnswers:
        parsed.practiceAnswers && typeof parsed.practiceAnswers === 'object'
          ? parsed.practiceAnswers
          : {},
      essayCompleted:
        parsed.essayCompleted && typeof parsed.essayCompleted === 'object'
          ? parsed.essayCompleted
          : {},
      lastExamResult: parsed.lastExamResult ?? null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeSummaryStats(progress: StudentProgress) {
  const totalMcq = PRACTICE_QUESTIONS.length;
  const completedMcq = Object.keys(progress.practiceAnswers).filter((id) =>
    PRACTICE_QUESTIONS.some((q) => q.id === id)
  ).length;
  const correctMcq = PRACTICE_QUESTIONS.filter(
    (q) => progress.practiceAnswers[q.id] === q.correctIndex
  ).length;

  const totalEssay = ESSAY_QUESTIONS.length;
  const completedEssay = Object.keys(progress.essayCompleted).filter((id) =>
    ESSAY_QUESTIONS.some((q) => q.id === id)
  ).length;

  const totalItems = totalMcq + totalEssay;
  const totalDone = completedMcq + completedEssay;
  const percent = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

  return {
    totalMcq,
    completedMcq,
    correctMcq,
    totalEssay,
    completedEssay,
    totalItems,
    totalDone,
    percent,
  };
}
