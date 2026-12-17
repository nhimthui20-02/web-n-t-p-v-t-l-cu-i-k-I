import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { LEVEL_LABELS, type ExamResultRecord } from '../data/types';

interface ReviewPageProps {
  result: ExamResultRecord | null;
  answers: Record<string, number> | null;
  onBackToResults: () => void;
  onGoToExam: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'unanswered';
const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ReviewPage: React.FC<ReviewPageProps> = ({
  result,
  answers,
  onBackToResults,
  onGoToExam,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const items = useMemo(() => {
    if (!answers) return [];
    return EXAM_QUESTIONS.map((q, index) => {
      const chosen = answers[q.id];
      const status: 'correct' | 'wrong' | 'unanswered' =
        chosen === undefined ? 'unanswered' : chosen === q.correctIndex ? 'correct' : 'wrong';
      return { q, index, chosen, status };
    });
  }, [answers]);

  if (!result || !answers) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 text-center">
        <div className="bg-white rounded-2xl border border-sky-200 p-8 space-y-4">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Chức năng xem lại chưa được mở
          </h1>
          <p className="text-sm text-slate-600">
            Bạn chỉ có thể xem lại đáp án và lời giải chi tiết sau khi đã nộp bài kiểm tra 30 câu.
          </p>
          <button
            type="button"
            onClick={onGoToExam}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer"
          >
            Đi tới trang Kiểm tra
          </button>
        </div>
      </div>
    );
  }

  const filtered = items.filter((item) => (filter === 'all' ? true : item.status === filter));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToResults}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại trang kết quả
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Xem lại bài kiểm tra & Lời giải chi tiết
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {result.studentName} · Lớp {result.className} · Điểm{' '}
            <span className="font-semibold text-sky-700 tabular-nums">{result.score.toFixed(2)}/10</span>
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-sky-100/70 rounded-xl border border-sky-200/70">
          {(
            [
              { id: 'all', label: `Tất cả (${items.length})` },
              { id: 'correct', label: `Đúng (${result.correctCount})` },
              { id: 'wrong', label: `Sai (${result.wrongCount})` },
              { id: 'unanswered', label: `Bỏ trống (${result.unansweredCount})` },
            ] as { id: ReviewFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-sky-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-sky-200 p-8 text-center text-sm text-slate-500">
            Không có câu hỏi nào thuộc mục lọc này.
          </div>
        ) : (
          filtered.map(({ q, index, chosen, status }) => (
            <article
              key={q.id}
              className="bg-white rounded-2xl border border-sky-200 p-6 space-y-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-900">Câu {index + 1}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-sky-700 font-medium">{LEVEL_LABELS[q.level]}</span>
                </div>

                {status === 'correct' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    Trả lời đúng
                  </span>
                )}
                {status === 'wrong' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                    <XCircle className="w-4 h-4" />
                    Trả lời sai
                  </span>
                )}
                {status === 'unanswered' && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <MinusCircle className="w-4 h-4" />
                    Chưa trả lời
                  </span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                {q.question}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === q.correctIndex;
                  const isChosenOpt = optIdx === chosen;

                  let cls = 'bg-[#F8FBFF] border-sky-100 text-slate-700';
                  if (isCorrectOpt) {
                    cls = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                  } else if (isChosenOpt && !isCorrectOpt) {
                    cls = 'bg-rose-50 border-rose-300 text-rose-950';
                  }

                  return (
                    <div
                      key={optIdx}
                      className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 ${cls}`}
                    >
                      <span className="font-bold shrink-0">{LETTERS[optIdx]}.</span>
                      <span className="flex-1">{opt}</span>
                      {isCorrectOpt && (
                        <span className="text-[11px] font-semibold text-emerald-700 shrink-0">
                          Đáp án đúng
                        </span>
                      )}
                      {isChosenOpt && !isCorrectOpt && (
                        <span className="text-[11px] font-semibold text-rose-700 shrink-0">
                          Bạn chọn
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#F5F9FF] border border-sky-100 p-4 text-sm text-slate-800 leading-relaxed">
                <span className="font-semibold text-sky-900">Giải thích chi tiết: </span>
                {q.explanation}
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
