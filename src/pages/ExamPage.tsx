import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Lock,
  Send,
  UserCheck,
} from 'lucide-react';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { LEVEL_LABELS, type ExamResultRecord } from '../data/types';

export interface ActiveExamSession {
  studentName: string;
  className: string;
  startedAt: number;
  remainingSeconds: number;
  answers: Record<string, number>;
  currentIndex: number;
  submitted: boolean;
}

interface ExamPageProps {
  session: ActiveExamSession | null;
  lastSubmittedResult: { record: ExamResultRecord; answers: Record<string, number> } | null;
  onStartExam: (studentName: string, className: string) => void;
  onUpdateSession: (updater: (prev: ActiveExamSession) => ActiveExamSession) => void;
  onSubmitExam: (finalSession: ActiveExamSession) => Promise<void>;
  onResetForNewExam: () => void;
  onViewLastResults: () => void;
  defaultName: string;
  defaultClass: string;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const TOTAL_SECONDS = 45 * 60;

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ExamPage: React.FC<ExamPageProps> = ({
  session,
  lastSubmittedResult,
  onStartExam,
  onUpdateSession,
  onSubmitExam,
  onResetForNewExam,
  onViewLastResults,
  defaultName,
  defaultClass,
}) => {
  const [nameInput, setNameInput] = useState(defaultName);
  const [classInput, setClassInput] = useState(defaultClass);
  const [formError, setFormError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const autoSubmittedRef = useRef(false);

  // Countdown timer when exam is active and not submitted
  useEffect(() => {
    if (!session || session.submitted) {
      autoSubmittedRef.current = false;
      return;
    }

    const timer = window.setInterval(() => {
      onUpdateSession((prev) => {
        if (prev.submitted) return prev;
        if (prev.remainingSeconds <= 1) {
          return { ...prev, remainingSeconds: 0 };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [session?.submitted, onUpdateSession]);

  // Auto-submit when countdown hits 0
  useEffect(() => {
    if (
      session &&
      !session.submitted &&
      session.remainingSeconds === 0 &&
      !autoSubmittedRef.current
    ) {
      autoSubmittedRef.current = true;
      setShowConfirmModal(false);
      setIsSubmitting(true);
      onSubmitExam(session).finally(() => setIsSubmitting(false));
    }
  }, [session, onSubmitExam]);

  const handleBeginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const cleanClass = classInput.trim();
    if (!cleanName || !cleanClass) {
      setFormError('Vui lòng nhập đầy đủ Họ và tên và Lớp trước khi bắt đầu kiểm tra.');
      return;
    }
    setFormError('');
    onStartExam(cleanName, cleanClass);
  };

  // Locked screen if the session has already been submitted
  if (session && session.submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl border border-sky-200 p-8 text-center space-y-5 shadow-xs">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Bài kiểm tra đã được nộp và khóa
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Học sinh <span className="font-semibold text-slate-900">{session.studentName}</span> (Lớp{' '}
            <span className="font-semibold text-slate-900">{session.className}</span>) đã hoàn thành bài kiểm tra này. Bạn không thể sửa đáp án hoặc nộp lại bài thi cũ.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {lastSubmittedResult && (
              <button
                type="button"
                onClick={onViewLastResults}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer"
              >
                Xem kết quả & Đáp án
              </button>
            )}
            <button
              type="button"
              onClick={onResetForNewExam}
              className="px-5 py-2.5 text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors cursor-pointer"
            >
              Làm lượt kiểm tra mới
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 1: Student Identification Form
  if (!session) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl border border-sky-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-medium text-sky-700">
              Chức năng 3 · Đề kiểm tra cuối học kì I
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Thông tin thí sinh trước khi làm bài
            </h1>
            <p className="text-sm text-slate-600">
              Vui lòng điền đầy đủ họ tên và lớp. Hệ thống chỉ mở đề thi khi thông tin hợp lệ.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F5F9FF] p-4 rounded-xl border border-sky-100 text-xs sm:text-sm">
            <div>
              <div className="text-slate-500">Số lượng câu</div>
              <div className="font-semibold text-slate-900 tabular-nums mt-0.5">30 câu</div>
            </div>
            <div>
              <div className="text-slate-500">Thời gian</div>
              <div className="font-semibold text-slate-900 tabular-nums mt-0.5">45 phút</div>
            </div>
            <div>
              <div className="text-slate-500">Thang điểm</div>
              <div className="font-semibold text-slate-900 tabular-nums mt-0.5">10,00 điểm</div>
            </div>
            <div>
              <div className="text-slate-500">Cấu trúc</div>
              <div className="font-semibold text-slate-900 mt-0.5">4 mức độ</div>
            </div>
          </div>

          <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 p-4 text-xs sm:text-sm text-slate-700 space-y-1.5 leading-relaxed">
            <div className="font-semibold text-sky-900">Quy định phòng thi:</div>
            <p>• Đề thi gồm: Câu 1–10 (Nhận biết), Câu 11–20 (Thông hiểu), Câu 21–27 (Vận dụng), Câu 28–30 (Vận dụng cao).</p>
            <p>• Trong quá trình làm bài không hiển thị đáp án đúng/sai hay lời giải.</p>
            <p>• Hệ thống tự động thu bài khi hết 45 phút và chấm điểm một lần duy nhất sau khi nộp.</p>
          </div>

          <form onSubmit={handleBeginSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Họ và tên học sinh <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  maxLength={100}
                  className="w-full px-4 py-2.5 rounded-xl border border-sky-200 bg-[#F8FBFF] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label
                  htmlFor="student-class"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Lớp <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-class"
                  type="text"
                  value={classInput}
                  onChange={(e) => {
                    setClassInput(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="Ví dụ: 11A1"
                  maxLength={30}
                  className="w-full px-4 py-2.5 rounded-xl border border-sky-200 bg-[#F8FBFF] text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {formError && (
              <div className="flex items-center gap-2 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {lastSubmittedResult ? (
                <button
                  type="button"
                  onClick={onViewLastResults}
                  className="text-sm font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                >
                  Xem lại kết quả lần thi gần nhất →
                </button>
              ) : (
                <span />
              )}

              <button
                type="submit"
                disabled={!nameInput.trim() || !classInput.trim()}
                className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                  nameInput.trim() && classInput.trim()
                    ? 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer active:scale-[0.98]'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                Bắt đầu kiểm tra
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Step 2: Active 30-Question Exam Interface
  const currentQ = EXAM_QUESTIONS[session.currentIndex];
  const answeredCount = Object.keys(session.answers).length;
  const unansweredCount = EXAM_QUESTIONS.length - answeredCount;
  const selectedOpt = session.answers[currentQ.id];
  const isTimeWarning = session.remainingSeconds <= 300; // last 5 minutes
  const progressPercent = Math.round((answeredCount / EXAM_QUESTIONS.length) * 100);

  const handleSelectOption = (optIndex: number) => {
    if (session.submitted || isSubmitting) return;
    onUpdateSession((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQ.id]: optIndex,
      },
    }));
  };

  const handleConfirmSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setShowConfirmModal(false);
    await onSubmitExam(session);
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Top Exam Status Bar */}
      <div className="bg-white rounded-2xl border border-sky-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500">
            Thí sinh: <span className="font-semibold text-slate-900">{session.studentName}</span> · Lớp{' '}
            <span className="font-semibold text-slate-900">{session.className}</span>
          </div>
          <div className="mt-1.5 flex items-center gap-3">
            <div className="w-40 sm:w-56 h-2 rounded-full bg-sky-100 overflow-hidden">
              <div
                className="h-full bg-sky-600 rounded-full transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-slate-700 tabular-nums">
              Đã làm {answeredCount}/30 câu
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-mono text-base font-bold tabular-nums ${
              isTimeWarning
                ? 'bg-rose-50 border-rose-300 text-rose-700'
                : 'bg-[#F5F9FF] border-sky-200 text-sky-900'
            }`}
            aria-label="Thời gian còn lại"
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(session.remainingSeconds)}</span>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setShowConfirmModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.98] rounded-xl transition-all cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            Nộp bài
          </button>
        </div>
      </div>

      {/* Main Split: Question Area + 30-Question Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-sky-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Câu {session.currentIndex + 1} / 30 ·{' '}
                <span className="font-semibold text-sky-700">
                  {LEVEL_LABELS[currentQ.level]}
                </span>
              </span>
              {selectedOpt !== undefined ? (
                <span className="font-medium text-sky-700">Đã chọn phương án {LETTERS[selectedOpt]}</span>
              ) : (
                <span className="text-slate-400">Chưa chọn đáp án</span>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
              Câu {session.currentIndex + 1}: {currentQ.question}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer active:scale-[0.995] ${
                    isSelected
                      ? 'bg-[#EBF4FF] border-sky-500 text-slate-950 font-medium ring-1 ring-sky-500'
                      : 'bg-[#F8FBFF] border-sky-200/80 hover:border-sky-400 hover:bg-sky-50/70 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                      isSelected
                        ? 'bg-sky-600 text-white'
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

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-sky-100">
            <button
              type="button"
              disabled={session.currentIndex === 0}
              onClick={() =>
                onUpdateSession((prev) => ({
                  ...prev,
                  currentIndex: Math.max(0, prev.currentIndex - 1),
                }))
              }
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-xl border transition-colors whitespace-nowrap ${
                session.currentIndex === 0
                  ? 'border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed'
                  : 'border-sky-200 text-slate-700 bg-white hover:bg-sky-50 cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Câu trước
            </button>

            <button
              type="button"
              disabled={session.currentIndex === EXAM_QUESTIONS.length - 1}
              onClick={() =>
                onUpdateSession((prev) => ({
                  ...prev,
                  currentIndex: Math.min(EXAM_QUESTIONS.length - 1, prev.currentIndex + 1),
                }))
              }
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                session.currentIndex === EXAM_QUESTIONS.length - 1
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'bg-sky-600 hover:bg-sky-700 text-white cursor-pointer'
              }`}
            >
              Câu tiếp theo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 30-Question Navigation Palette */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-sky-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              Bảng câu hỏi (1 – 30)
            </h3>
            <span className="text-xs text-slate-500 tabular-nums">
              Còn {unansweredCount} câu trống
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
            {EXAM_QUESTIONS.map((q, idx) => {
              const isAnswered = session.answers[q.id] !== undefined;
              const isCurrent = idx === session.currentIndex;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() =>
                    onUpdateSession((prev) => ({ ...prev, currentIndex: idx }))
                  }
                  className={`h-10 rounded-xl border text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                    isAnswered
                      ? 'bg-sky-600 border-sky-600 text-white hover:bg-sky-700'
                      : 'bg-white border-sky-200 text-slate-700 hover:bg-sky-50'
                  } ${isCurrent ? 'ring-2 ring-slate-900 ring-offset-1' : ''}`}
                  aria-label={`Chuyển đến câu ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-sky-100 space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-sky-600 inline-block" />
                Đã chọn đáp án
              </span>
              <span className="font-semibold tabular-nums">{answeredCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded border border-sky-300 bg-white inline-block" />
                Chưa trả lời
              </span>
              <span className="font-semibold tabular-nums">{unansweredCount}</span>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-500 space-y-1">
            <div>• Câu 1–10: Nhận biết</div>
            <div>• Câu 11–20: Thông hiểu</div>
            <div>• Câu 21–27: Vận dụng</div>
            <div>• Câu 28–30: Vận dụng cao</div>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
        >
          <div className="bg-white rounded-2xl border border-sky-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="confirm-submit-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Xác nhận nộp bài kiểm tra
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {unansweredCount > 0 ? (
                    <>
                      Bạn vẫn còn{' '}
                      <span className="font-bold text-rose-700">{unansweredCount} câu chưa trả lời</span>{' '}
                      (các câu bỏ trống sẽ không được tính điểm). Sau khi nộp, bài thi sẽ bị khóa và chấm điểm ngay.
                    </>
                  ) : (
                    'Bạn đã hoàn thành đủ 30/30 câu hỏi. Sau khi nộp, bài thi sẽ được khóa và hệ thống tiến hành chấm điểm.'
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
              >
                Làm bài tiếp
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmSubmit}
                className="px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl cursor-pointer"
              >
                {isSubmitting ? 'Đang chấm điểm...' : 'Xác nhận nộp bài'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const EXAM_DURATION_SECONDS = TOTAL_SECONDS;
