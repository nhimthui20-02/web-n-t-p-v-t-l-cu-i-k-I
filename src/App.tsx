/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar, type AppPage } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { PracticePage } from './pages/PracticePage';
import { EssayPage } from './pages/EssayPage';
import {
  EXAM_DURATION_SECONDS,
  ExamPage,
  type ActiveExamSession,
} from './pages/ExamPage';
import { ResultsPage } from './pages/ResultsPage';
import { ReviewPage } from './pages/ReviewPage';
import { TeacherPage } from './pages/TeacherPage';
import { EXAM_QUESTIONS } from './data/examQuestions';
import type { ExamResultRecord } from './data/types';
import { loadProgress, saveProgress, type StudentProgress } from './utils/storage';

const ACTIVE_EXAM_KEY = 'physics_master_active_exam_v1';

function getRating(score: number): string {
  if (score >= 9) return 'Xuất sắc';
  if (score >= 8) return 'Giỏi';
  if (score >= 6.5) return 'Khá';
  if (score >= 5) return 'Đạt';
  return 'Cần cố gắng thêm';
}

export default function App() {
  const [page, setPage] = useState<AppPage>('home');
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());

  const [examSession, setExamSession] = useState<ActiveExamSession | null>(() => {
    try {
      const raw = sessionStorage.getItem(ACTIVE_EXAM_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as ActiveExamSession;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    try {
      if (examSession) {
        sessionStorage.setItem(ACTIVE_EXAM_KEY, JSON.stringify(examSession));
      } else {
        sessionStorage.removeItem(ACTIVE_EXAM_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [examSession]);

  const handleNavigate = (nextPage: AppPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPracticeAnswer = (questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      practiceAnswers: {
        ...prev.practiceAnswers,
        [questionId]: optionIndex,
      },
    }));
  };

  const handleResetPractice = (questionIds: string[]) => {
    setProgress((prev) => {
      const nextAnswers = { ...prev.practiceAnswers };
      for (const id of questionIds) {
        delete nextAnswers[id];
      }
      return {
        ...prev,
        practiceAnswers: nextAnswers,
      };
    });
  };

  const handleMarkEssayCompleted = (essayId: string, status: 'correct' | 'partial') => {
    setProgress((prev) => ({
      ...prev,
      essayCompleted: {
        ...prev.essayCompleted,
        [essayId]: status,
      },
    }));
  };

  const handleStartExam = (studentName: string, className: string) => {
    setProgress((prev) => ({
      ...prev,
      studentName,
      className,
    }));
    setExamSession({
      studentName,
      className,
      startedAt: Date.now(),
      remainingSeconds: EXAM_DURATION_SECONDS,
      answers: {},
      currentIndex: 0,
      submitted: false,
    });
  };

  const handleUpdateExamSession = useCallback(
    (updater: (prev: ActiveExamSession) => ActiveExamSession) => {
      setExamSession((prev) => (prev ? updater(prev) : null));
    },
    []
  );

  const handleSubmitExam = useCallback(
    async (finalSession: ActiveExamSession) => {
      if (finalSession.submitted) return;

      let correctCount = 0;
      let wrongCount = 0;
      let unansweredCount = 0;

      const breakdown = {
        nhanBiet: { correct: 0, total: 10 },
        thongHieu: { correct: 0, total: 10 },
        vanDung: { correct: 0, total: 7 },
        vanDungCao: { correct: 0, total: 3 },
      };

      for (const q of EXAM_QUESTIONS) {
        const chosen = finalSession.answers[q.id];
        const isCorrect = chosen !== undefined && chosen === q.correctIndex;
        if (chosen === undefined) {
          unansweredCount++;
        } else if (isCorrect) {
          correctCount++;
        } else {
          wrongCount++;
        }

        if (isCorrect) {
          if (q.level === 'nhan_biet') breakdown.nhanBiet.correct++;
          else if (q.level === 'thong_hieu') breakdown.thongHieu.correct++;
          else if (q.level === 'van_dung') breakdown.vanDung.correct++;
          else if (q.level === 'van_dung_cao') breakdown.vanDungCao.correct++;
        }
      }

      const durationSeconds = Math.min(
        EXAM_DURATION_SECONDS,
        Math.max(1, EXAM_DURATION_SECONDS - finalSession.remainingSeconds)
      );
      const rawScore = (correctCount / 30) * 10;
      const score = Math.round(rawScore * 100) / 100;
      const rating = getRating(score);

      let savedRecord: ExamResultRecord = {
        id: `local-${Date.now()}`,
        studentName: finalSession.studentName,
        className: finalSession.className,
        totalQuestions: 30,
        correctCount,
        wrongCount,
        unansweredCount,
        score,
        rating,
        durationSeconds,
        submittedAt: new Date().toISOString(),
        levelBreakdown: breakdown,
      };

      try {
        const res = await fetch('/api/exam-results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentName: finalSession.studentName,
            className: finalSession.className,
            correctCount,
            wrongCount,
            unansweredCount,
            durationSeconds,
            levelBreakdown: breakdown,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.result) {
            savedRecord = data.result;
          }
        }
      } catch {
        // Still proceed to show local result if network call fails
      }

      // Lock current exam session and persist result
      setExamSession({ ...finalSession, submitted: true });
      setProgress((prev) => ({
        ...prev,
        lastExamResult: {
          record: savedRecord,
          answers: { ...finalSession.answers },
        },
      }));
      setPage('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleResetForNewExam = () => {
    setExamSession(null);
    setPage('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FF] text-slate-900">
      <Navbar
        currentPage={page}
        onNavigate={handleNavigate}
        isExamLocked={Boolean(examSession && !examSession.submitted)}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage progress={progress} onNavigate={handleNavigate} />
        )}

        {page === 'practice' && (
          <PracticePage
            savedAnswers={progress.practiceAnswers}
            onSelectAnswer={handleSelectPracticeAnswer}
            onResetPractice={handleResetPractice}
          />
        )}

        {page === 'essay' && (
          <EssayPage
            completedEssays={progress.essayCompleted}
            onMarkCompleted={handleMarkEssayCompleted}
          />
        )}

        {page === 'exam' && (
          <ExamPage
            session={examSession}
            lastSubmittedResult={progress.lastExamResult}
            onStartExam={handleStartExam}
            onUpdateSession={handleUpdateExamSession}
            onSubmitExam={handleSubmitExam}
            onResetForNewExam={handleResetForNewExam}
            onViewLastResults={() => handleNavigate('results')}
            defaultName={progress.studentName}
            defaultClass={progress.className}
          />
        )}

        {page === 'results' && (
          <ResultsPage
            result={progress.lastExamResult?.record ?? null}
            onOpenReview={() => handleNavigate('review')}
            onStartNewExam={handleResetForNewExam}
          />
        )}

        {page === 'review' && (
          <ReviewPage
            result={progress.lastExamResult?.record ?? null}
            answers={progress.lastExamResult?.answers ?? null}
            onBackToResults={() => handleNavigate('results')}
            onGoToExam={() => handleNavigate('exam')}
          />
        )}

        {page === 'teacher' && <TeacherPage />}
      </main>

      <footer className="mt-16 border-t border-sky-100 bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Physics Master – Chinh Phục Vật Lí · Ôn tập Vật lí 11 Cuối học kì I
          </div>
          <div>
            Chuyên đề: Sóng dọc – Sóng ngang · Chương trình GDPT 2018
          </div>
        </div>
      </footer>
    </div>
  );
}
