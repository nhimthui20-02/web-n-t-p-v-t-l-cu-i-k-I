import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from 'lucide-react';
import { ESSAY_QUESTIONS } from '../data/essayQuestions';
import { PhysicsDiagram } from '../components/PhysicsDiagrams';
import {
  gradeFillBlank,
  gradeMatching,
  gradeTextAnswer,
  type EssayGradeResult,
} from '../utils/essayGrader';

interface EssayPageProps {
  completedEssays: Record<string, 'correct' | 'partial'>;
  onMarkCompleted: (essayId: string, status: 'correct' | 'partial') => void;
}

const MATH_SYMBOLS = ['√', 'λ', 'Δφ', 'π', 'ω', '≈'];

export const EssayPage: React.FC<EssayPageProps> = ({
  completedEssays,
  onMarkCompleted,
}) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = ESSAY_QUESTIONS[activeIdx];

  // State per question ID
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [fillValues, setFillValues] = useState<Record<string, Record<string, string>>>({});
  const [matchValues, setMatchValues] = useState<Record<string, Record<string, string>>>({});

  const [gradeResults, setGradeResults] = useState<Record<string, EssayGradeResult>>({});
  const [fillItemResults, setFillItemResults] = useState<Record<string, Record<string, boolean>>>({});
  const [matchItemResults, setMatchItemResults] = useState<Record<string, Record<string, boolean>>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<boolean>(false);

  const currentGrade = gradeResults[current.id];
  const isSolutionOpen = Boolean(showSolution[current.id]);

  const handleCheck = () => {
    if (current.type === 'fill_blank') {
      const inputs = fillValues[current.id] ?? {};
      const { results, summary } = gradeFillBlank(current, inputs);
      setFillItemResults((prev) => ({ ...prev, [current.id]: results }));
      setGradeResults((prev) => ({ ...prev, [current.id]: summary }));
      if (summary.status !== 'incorrect') {
        onMarkCompleted(current.id, summary.status);
      }
    } else if (current.type === 'matching') {
      const inputs = matchValues[current.id] ?? {};
      const { results, summary } = gradeMatching(current, inputs);
      setMatchItemResults((prev) => ({ ...prev, [current.id]: results }));
      setGradeResults((prev) => ({ ...prev, [current.id]: summary }));
      if (summary.status !== 'incorrect') {
        onMarkCompleted(current.id, summary.status);
      }
    } else {
      const answer = textAnswers[current.id] ?? '';
      const summary = gradeTextAnswer(current, answer);
      setGradeResults((prev) => ({ ...prev, [current.id]: summary }));
      if (summary.status !== 'incorrect') {
        onMarkCompleted(current.id, summary.status);
      }
    }
  };

  const handleNext = () => {
    setShowHints(false);
    setActiveIdx((prev) => (prev < ESSAY_QUESTIONS.length - 1 ? prev + 1 : 0));
  };

  const insertSymbol = (sym: string) => {
    const prevVal = textAnswers[current.id] ?? '';
    setTextAnswers((prev) => ({
      ...prev,
      [current.id]: prevVal + sym,
    }));
  };

  const typeLabel = (type: string) => {
    switch (type) {
      case 'fill_blank':
        return 'Điền khuyết';
      case 'matching':
        return 'Nối khái niệm';
      case 'calculation':
        return 'Tính toán';
      default:
        return 'Tự luận giải thích';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <div className="text-xs font-medium text-sky-700">
          Chức năng 2 · Luyện tập chủ động & Phân tích từng bước
        </div>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Luyện tập tự luận Vật lí 11
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Exercise List */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-sky-200 p-4 space-y-2">
          <div className="px-2 pb-2 border-b border-sky-100 flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>Danh sách bài tập ({ESSAY_QUESTIONS.length})</span>
            <span className="tabular-nums text-sky-700">
              Đã đạt {Object.keys(completedEssays).length}/{ESSAY_QUESTIONS.length}
            </span>
          </div>

          <div className="space-y-1.5">
            {ESSAY_QUESTIONS.map((item, idx) => {
              const active = idx === activeIdx;
              const status = completedEssays[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setShowHints(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer flex items-start justify-between gap-2 ${
                    active
                      ? 'bg-[#EBF4FF] text-sky-900 font-semibold border border-sky-300'
                      : 'hover:bg-sky-50/70 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 font-normal">
                      {typeLabel(item.type)}
                    </div>
                    <div className="text-sm truncate">{item.title}</div>
                  </div>
                  {status && (
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-1 ${
                        status === 'correct' ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Exercise Workspace */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-sky-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-sky-700">{typeLabel(current.type)}</span>
              <span aria-hidden="true">·</span>
              <span>{current.topic}</span>
              {current.source && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{current.source}</span>
                </>
              )}
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">{current.title}</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {current.prompt}
            </p>
          </div>

          {current.diagramId && <PhysicsDiagram diagramId={current.diagramId} />}

          {/* Type 1: Fill in the blank */}
          {current.type === 'fill_blank' && current.fillBlanks && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowHints((h) => !h)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHints ? 'Ẩn gợi ý' : 'Xem gợi ý từ khóa'}
                </button>
              </div>
              {current.fillBlanks.map((blank) => {
                const val = fillValues[current.id]?.[blank.key] ?? '';
                const itemOk = fillItemResults[current.id]?.[blank.key];
                return (
                  <div
                    key={blank.key}
                    className={`rounded-xl border p-4 text-sm sm:text-base leading-relaxed ${
                      itemOk === true
                        ? 'bg-emerald-50/60 border-emerald-300'
                        : itemOk === false
                        ? 'bg-rose-50/50 border-rose-300'
                        : 'bg-[#F8FBFF] border-sky-200/80'
                    }`}
                  >
                    <span>{blank.promptBefore}</span>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) =>
                        setFillValues((prev) => ({
                          ...prev,
                          [current.id]: {
                            ...(prev[current.id] ?? {}),
                            [blank.key]: e.target.value,
                          },
                        }))
                      }
                      placeholder="Nhập từ khóa..."
                      className="inline-block w-48 sm:w-56 mx-1 px-3 py-1 text-sm font-medium bg-white border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <span>{blank.promptAfter}</span>
                    {showHints && (
                      <div className="mt-2 text-xs text-sky-700">{blank.hint}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Type 2: Matching */}
          {current.type === 'matching' && current.matchingPairs && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-[#F8FBFF] p-4 rounded-xl border border-sky-100 text-xs sm:text-sm">
                <div className="font-semibold text-slate-700">Cột B (Các khái niệm tương ứng):</div>
                <div className="space-y-1 text-slate-600 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <span className="font-semibold text-sky-700">a.</span> phương dao động và phương truyền sóng.
                  </div>
                  <div>
                    <span className="font-semibold text-sky-700">b.</span> chân không.
                  </div>
                  <div>
                    <span className="font-semibold text-sky-700">c.</span> 16 Hz – 20 000 Hz.
                  </div>
                  <div>
                    <span className="font-semibold text-sky-700">d.</span> nguồn năng lượng.
                  </div>
                </div>
              </div>

              {current.matchingPairs.map((pair) => {
                const selected = matchValues[current.id]?.[pair.id] ?? '';
                const itemOk = matchItemResults[current.id]?.[pair.id];
                return (
                  <div
                    key={pair.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border ${
                      itemOk === true
                        ? 'bg-emerald-50/60 border-emerald-300'
                        : itemOk === false
                        ? 'bg-rose-50/50 border-rose-300'
                        : 'bg-white border-sky-200'
                    }`}
                  >
                    <span className="text-sm font-medium text-slate-800">{pair.left}</span>
                    <select
                      value={selected}
                      onChange={(e) =>
                        setMatchValues((prev) => ({
                          ...prev,
                          [current.id]: {
                            ...(prev[current.id] ?? {}),
                            [pair.id]: e.target.value,
                          },
                        }))
                      }
                      aria-label={`Chọn đáp án cho ý ${pair.id}`}
                      className="px-3 py-2 text-sm bg-[#F8FBFF] border border-sky-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer sm:w-64 shrink-0"
                    >
                      <option value="">-- Chọn ý cột B --</option>
                      <option value="a">a. phương dao động và phương truyền sóng.</option>
                      <option value="b">b. chân không.</option>
                      <option value="c">c. 16 Hz – 20 000 Hz</option>
                      <option value="d">d. nguồn năng lượng.</option>
                    </select>
                  </div>
                );
              })}
            </div>
          )}

          {/* Type 3 & 4: Open Concept or Calculation */}
          {(current.type === 'open_concept' || current.type === 'calculation') && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="essay-textarea"
                  className="text-sm font-semibold text-slate-700"
                >
                  Câu trả lời của bạn
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-500 mr-1">Chèn ký hiệu:</span>
                  {MATH_SYMBOLS.map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => insertSymbol(sym)}
                      className="px-2 py-1 text-xs font-mono bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded text-sky-800 cursor-pointer"
                    >
                      {sym}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                id="essay-textarea"
                rows={4}
                value={textAnswers[current.id] ?? ''}
                onChange={(e) =>
                  setTextAnswers((prev) => ({ ...prev, [current.id]: e.target.value }))
                }
                placeholder={
                  current.type === 'calculation'
                    ? 'Nhập cách tính và kết quả kèm đơn vị (ví dụ: λ_min = 0,0206 m hoặc 2,06 cm)...'
                    : 'Nhập câu trả lời bằng lời văn của bạn (hệ thống đánh giá theo ý nghĩa vật lí)...'
                }
                className="w-full rounded-xl border border-sky-200 bg-[#F8FBFF] p-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCheck}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.98] rounded-xl transition-all cursor-pointer whitespace-nowrap"
            >
              Kiểm tra đáp án
            </button>

            <button
              type="button"
              onClick={() =>
                setShowSolution((prev) => ({
                  ...prev,
                  [current.id]: !prev[current.id],
                }))
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSolutionOpen ? (
                <>
                  Ẩn lời giải chi tiết
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Xem lời giải chi tiết
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="ml-auto inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-sky-50 border border-sky-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Làm câu tiếp theo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grading Feedback */}
          {currentGrade && (
            <div
              className={`rounded-xl border p-5 space-y-3 ${
                currentGrade.status === 'correct'
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : currentGrade.status === 'partial'
                  ? 'bg-amber-50/70 border-amber-200'
                  : 'bg-rose-50/60 border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {currentGrade.status === 'correct' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                ) : (
                  <AlertCircle
                    className={`w-5 h-5 shrink-0 ${
                      currentGrade.status === 'partial' ? 'text-amber-700' : 'text-rose-700'
                    }`}
                  />
                )}
                <span
                  className={`font-display text-base font-bold ${
                    currentGrade.status === 'correct'
                      ? 'text-emerald-800'
                      : currentGrade.status === 'partial'
                      ? 'text-amber-900'
                      : 'text-rose-800'
                  }`}
                >
                  {currentGrade.headline}
                </span>
              </div>

              <ul className="space-y-1 text-sm text-slate-800 list-disc list-inside">
                {currentGrade.feedbackItems.map((fb, idx) => (
                  <li key={idx}>{fb}</li>
                ))}
              </ul>

              <div className="bg-white/85 rounded-lg p-3.5 border border-slate-200/80 text-sm text-slate-800">
                <span className="font-semibold text-sky-800">Đáp án tham khảo: </span>
                {current.referenceAnswer}
              </div>
            </div>
          )}

          {/* Detailed Step-by-Step Solution */}
          {isSolutionOpen && (
            <div className="rounded-xl border border-sky-200 bg-[#F8FBFF] p-5 space-y-2.5">
              <div className="font-display text-sm font-bold text-sky-900">
                Lời giải chi tiết từng bước
              </div>
              <div className="text-sm text-slate-800 bg-white rounded-lg p-3 border border-sky-100">
                <span className="font-semibold">Đáp án chuẩn: </span>
                {current.referenceAnswer}
              </div>
              <ol className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {current.detailedSteps.map((step, i) => (
                  <li key={i} className="bg-white rounded-lg p-3 border border-sky-100">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
