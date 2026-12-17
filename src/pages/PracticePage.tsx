import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { PRACTICE_QUESTIONS } from '../data/practiceQuestions';
import { LEVEL_LABELS, type DifficultyLevel } from '../data/types';
import { PhysicsDiagram } from '../components/PhysicsDiagrams';

interface PracticePageProps {
  savedAnswers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetPractice: (questionIds: string[]) => void;
}

type FilterLevel = 'all' | 'nhan_biet' | 'thong_hieu' | 'van_dung';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const PracticePage: React.FC<PracticePageProps> = ({
  savedAnswers,
  onSelectAnswer,
  onResetPractice,
}) => {
  const [filter, setFilter] = useState<FilterLevel>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const filteredQuestions = useMemo(() => {
    if (filter === 'all') return PRACTICE_QUESTIONS;
    return PRACTICE_QUESTIONS.filter((q) => q.level === filter);
  }, [filter]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQuestion = filteredQuestions[safeIndex];

  const completedInFilter = filteredQuestions.filter(
    (q) => savedAnswers[q.id] !== undefined
  ).length;
  const correctInFilter = filteredQuestions.filter(
    (q) => savedAnswers[q.id] === q.correctIndex
  ).length;

  const selectedOption = currentQuestion ? savedAnswers[currentQuestion.id] : undefined;
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;

  const handleFilterChange = (nextFilter: FilterLevel) => {
    setFilter(nextFilter);
    setCurrentIndex(0);
  };

  const handleReset = () => {
    onResetPractice(filteredQuestions.map((q) => q.id));
    setCurrentIndex(0);
  };

  const handleNext = () => {
    if (safeIndex < filteredQuestions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-sky-700">
            Chức năng 1 · Trắc nghiệm có giải thích tức thì
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Ôn tập kiến thức Sóng dọc – Sóng ngang
          </h1>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="bg-white border border-sky-200 rounded-xl px-4 py-2 tabular-nums">
            <span className="text-slate-500">Đã hoàn thành: </span>
            <span className="font-semibold text-slate-900">
              {completedInFilter}/{filteredQuestions.length}
            </span>
          </div>
          <div className="bg-white border border-sky-200 rounded-xl px-4 py-2 tabular-nums">
            <span className="text-slate-500">Trả lời đúng: </span>
            <span className="font-semibold text-emerald-700">{correctInFilter}</span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-sky-50 border border-sky-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Làm lại
          </button>
        </div>
      </div>

      {/* Level Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-sky-100/70 rounded-xl border border-sky-200/70"
          role="tablist"
          aria-label="Chọn cấp độ câu hỏi"
        >
          {(
            [
              { id: 'all', label: `Tất cả (${PRACTICE_QUESTIONS.length})` },
              { id: 'nhan_biet', label: 'Nhận biết' },
              { id: 'thong_hieu', label: 'Thông hiểu' },
              { id: 'van_dung', label: 'Vận dụng' },
            ] as { id: FilterLevel; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => handleFilterChange(tab.id)}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-sky-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-500 tabular-nums">
          Câu {safeIndex + 1} / {filteredQuestions.length}
        </div>
      </div>

      {/* Question Navigator Strip */}
      <div className="flex flex-wrap gap-1.5">
        {filteredQuestions.map((q, idx) => {
          const ans = savedAnswers[q.id];
          const answered = ans !== undefined;
          const right = answered && ans === q.correctIndex;
          const isCurrent = idx === safeIndex;

          let btnStyle = 'bg-white border-sky-200 text-slate-700 hover:bg-sky-50';
          if (answered) {
            btnStyle = right
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-rose-50 border-rose-300 text-rose-800';
          }
          if (isCurrent) {
            btnStyle += ' ring-2 ring-sky-600 ring-offset-1 font-bold';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`w-9 h-9 rounded-lg border text-xs font-medium tabular-nums transition-all cursor-pointer ${btnStyle}`}
              aria-label={`Câu ${idx + 1}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Main Question Card */}
      {currentQuestion && (
        <div className="bg-white rounded-2xl border border-sky-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sky-700">
                {LEVEL_LABELS[currentQuestion.level as DifficultyLevel]}
              </span>
              {currentQuestion.source && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.source}</span>
                </>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
              Câu {safeIndex + 1}: {currentQuestion.question}
            </h2>
          </div>

          {currentQuestion.diagramId && <PhysicsDiagram diagramId={currentQuestion.diagramId} />}

          {/* 4 Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let optionClass =
                'bg-[#F8FBFF] border-sky-200/80 hover:border-sky-400 hover:bg-sky-50/70 text-slate-800';

              if (isAnswered) {
                if (isCorrectOption) {
                  optionClass = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                } else if (isChosen && !isCorrectOption) {
                  optionClass = 'bg-rose-50 border-rose-400 text-rose-950';
                } else {
                  optionClass = 'bg-slate-50/60 border-slate-200 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => onSelectAnswer(currentQuestion.id, idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                  } ${optionClass}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isAnswered && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isChosen && !isCorrectOption
                        ? 'bg-rose-600 text-white'
                        : 'bg-white border border-sky-200 text-sky-700'
                    }`}
                  >
                    {LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed flex-1">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation (ONLY shown after student selects) */}
          {isAnswered && (
            <div
              className={`rounded-xl border p-5 space-y-3 ${
                isCorrect
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-rose-50/60 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
                )}
                <span
                  className={`font-display text-base font-bold ${
                    isCorrect ? 'text-emerald-800' : 'text-rose-800'
                  }`}
                >
                  {isCorrect
                    ? 'Chính xác!'
                    : 'Chưa chính xác, hãy thử ghi nhớ kiến thức này!'}
                </span>
              </div>

              <div className="text-sm text-slate-800 space-y-2 leading-relaxed">
                <p>
                  <span className="font-semibold">Đáp án đúng: </span>
                  {LETTERS[currentQuestion.correctIndex]}.{' '}
                  {currentQuestion.options[currentQuestion.correctIndex]}
                </p>

                {!isCorrect && (
                  <p className="text-rose-900 bg-white/70 rounded-lg p-3 border border-rose-200/80">
                    <span className="font-semibold">
                      Vì sao lựa chọn {LETTERS[selectedOption]} chưa đúng:{' '}
                    </span>
                    {currentQuestion.wrongExplanations[selectedOption]}
                  </p>
                )}

                <p className="bg-white/80 rounded-lg p-3 border border-slate-200/70">
                  <span className="font-semibold text-sky-800">Giải thích chi tiết: </span>
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-sky-100">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white hover:bg-sky-50 border border-sky-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Làm lại phần này
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.98] rounded-xl transition-all cursor-pointer whitespace-nowrap"
            >
              {safeIndex < filteredQuestions.length - 1 ? 'Câu tiếp theo' : 'Quay lại câu 1'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
