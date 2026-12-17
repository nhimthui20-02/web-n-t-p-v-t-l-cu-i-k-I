import React from 'react';
import { Award, CheckCircle2, Eye, RotateCcw, XCircle } from 'lucide-react';
import type { ExamResultRecord } from '../data/types';

interface ResultsPageProps {
  result: ExamResultRecord | null;
  onOpenReview: () => void;
  onStartNewExam: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} phút ${String(s).padStart(2, '0')} giây`;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  result,
  onOpenReview,
  onStartNewExam,
}) => {
  if (!result) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 text-center">
        <div className="bg-white rounded-2xl border border-sky-200 p-8 space-y-4">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Chưa có kết quả kiểm tra
          </h1>
          <p className="text-sm text-slate-600">
            Bạn cần hoàn thành và nộp bài kiểm tra 30 câu trước khi xem bảng điểm và lời giải chi tiết.
          </p>
          <button
            type="button"
            onClick={onStartNewExam}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer"
          >
            Đi tới trang Kiểm tra
          </button>
        </div>
      </div>
    );
  }

  const total = result.totalQuestions;
  const correctPct = (result.correctCount / total) * 100;
  const wrongPct = (result.wrongCount / total) * 100;

  // SVG Donut chart geometry (radius 54, circumference ~339.29)
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const correctArc = (correctPct / 100) * circumference;
  const wrongArc = (wrongPct / 100) * circumference;

  const levels = [
    { label: 'Nhận biết (Câu 1–10)', data: result.levelBreakdown.nhanBiet },
    { label: 'Thông hiểu (Câu 11–20)', data: result.levelBreakdown.thongHieu },
    { label: 'Vận dụng (Câu 21–27)', data: result.levelBreakdown.vanDung },
    { label: 'Vận dụng cao (Câu 28–30)', data: result.levelBreakdown.vanDungCao },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-sky-700">
            Kết quả bài kiểm tra cuối học kì I
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Báo cáo điểm số & Phân tích năng lực
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenReview}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-4 h-4" />
            Xem lại bài kiểm tra
          </button>
          <button
            type="button"
            onClick={onStartNewExam}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-700 bg-white hover:bg-sky-50 border border-sky-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Làm đề mới
          </button>
        </div>
      </div>

      {/* Top Summary Banner */}
      <div className="bg-white rounded-2xl border border-sky-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xs">
        <div className="md:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-sky-100">
            <div>
              <div className="text-xs text-slate-500">Họ và tên</div>
              <div className="text-base font-bold text-slate-900 mt-0.5">{result.studentName}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Lớp</div>
              <div className="text-base font-bold text-slate-900 mt-0.5">{result.className}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Thời gian hoàn thành</div>
              <div className="text-base font-semibold text-slate-900 tabular-nums mt-0.5">
                {formatDuration(result.durationSeconds)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="text-xs font-medium text-slate-500">Tổng điểm (Thang 10)</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-4xl sm:text-5xl font-bold text-sky-700 tabular-nums">
                  {result.score.toFixed(2)}
                </span>
                <span className="text-base font-medium text-slate-500">/ 10</span>
              </div>
            </div>

            <div className="bg-[#EBF4FF] border border-sky-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <Award className="w-6 h-6 text-sky-700 shrink-0" />
              <div>
                <div className="text-xs text-slate-600">Xếp loại</div>
                <div className="font-display text-lg font-bold text-slate-900">
                  {result.rating}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="rounded-xl bg-[#F8FBFF] border border-sky-100 p-3">
              <div className="text-xs text-slate-500">Tổng số câu</div>
              <div className="font-display text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                {result.totalQuestions}
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3">
              <div className="text-xs text-emerald-800 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Trả lời đúng
              </div>
              <div className="font-display text-xl font-bold text-emerald-800 tabular-nums mt-0.5">
                {result.correctCount}
              </div>
            </div>
            <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-3">
              <div className="text-xs text-rose-800 flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" />
                Trả lời sai
              </div>
              <div className="font-display text-xl font-bold text-rose-800 tabular-nums mt-0.5">
                {result.wrongCount}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-600">Chưa trả lời</div>
              <div className="font-display text-xl font-bold text-slate-800 tabular-nums mt-0.5">
                {result.unansweredCount}
              </div>
            </div>
          </div>
        </div>

        {/* SVG Donut Chart */}
        <div className="md:col-span-5 flex flex-col items-center justify-center bg-[#F8FBFF] rounded-2xl border border-sky-100 p-6">
          <div className="relative w-44 h-44">
            <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" role="img" aria-label="Biểu đồ tỷ lệ đúng và sai">
              {/* Background ring (unanswered) */}
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="16"
              />
              {/* Wrong segment */}
              {wrongArc > 0 && (
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth="16"
                  strokeDasharray={`${wrongArc} ${circumference}`}
                  strokeDashoffset={-correctArc}
                />
              )}
              {/* Correct segment */}
              {correctArc > 0 && (
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="16"
                  strokeDasharray={`${correctArc} ${circumference}`}
                  strokeDashoffset={0}
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {Math.round(correctPct)}%
              </span>
              <span className="text-xs text-slate-500">Tỷ lệ đúng</span>
            </div>
          </div>

          <div className="mt-5 w-full space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-700">
                <span className="w-3 h-3 rounded-xs bg-emerald-600 inline-block" />
                Đúng ({result.correctCount} câu)
              </span>
              <span className="font-mono font-semibold tabular-nums">
                {Math.round(correctPct)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-700">
                <span className="w-3 h-3 rounded-xs bg-rose-600 inline-block" />
                Sai ({result.wrongCount} câu)
              </span>
              <span className="font-mono font-semibold tabular-nums">
                {Math.round(wrongPct)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-700">
                <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block" />
                Chưa trả lời ({result.unansweredCount} câu)
              </span>
              <span className="font-mono font-semibold tabular-nums">
                {Math.round((result.unansweredCount / total) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown by Cognitive Level */}
      <div className="bg-white rounded-2xl border border-sky-200 p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Kết quả chi tiết theo mức độ nhận thức
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {levels.map((lvl) => {
            const pct = lvl.data.total > 0 ? Math.round((lvl.data.correct / lvl.data.total) * 100) : 0;
            return (
              <div key={lvl.label} className="rounded-xl bg-[#F8FBFF] border border-sky-100 p-4 space-y-2">
                <div className="text-xs font-medium text-slate-600">{lvl.label}</div>
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-xl font-bold text-slate-900 tabular-nums">
                    {lvl.data.correct}/{lvl.data.total}
                  </span>
                  <span className="text-xs font-semibold text-sky-700 tabular-nums">{pct}%</span>
                </div>
                <div className="h-2 w-full bg-sky-100 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-600 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
