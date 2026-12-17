import React from 'react';
import { ArrowRight, BookOpen, ClipboardCheck, FileEdit, GraduationCap } from 'lucide-react';
import type { AppPage } from '../components/Navbar';
import { WaveSimulator } from '../components/WaveSimulator';
import { computeSummaryStats, type StudentProgress } from '../utils/storage';

interface HomePageProps {
  progress: StudentProgress;
  onNavigate: (page: AppPage) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ progress, onNavigate }) => {
  const stats = computeSummaryStats(progress);
  const greetingName = progress.studentName.trim() ? progress.studentName.trim() : 'bạn học sinh';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <div className="text-sm font-medium text-sky-700">
            Vật lí 11 · Chuyên đề Sóng dọc – Sóng ngang · Cuối học kì I
          </div>

          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-[1.16] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Physics Master – Chinh Phục Vật Lí
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            Học dễ hiểu – Luyện tập thông minh – Tự tin đạt điểm cao. Xin chào{' '}
            <span className="font-semibold text-slate-900">{greetingName}</span>, hãy bắt đầu hệ
            thống hóa kiến thức sóng cơ và rèn kỹ năng giải đề trước kì thi cuối kì I.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.98] rounded-xl transition-all cursor-pointer whitespace-nowrap shadow-xs"
            >
              Ôn tập kiến thức
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-sky-700 bg-white hover:bg-sky-50 border border-sky-200 active:scale-[0.98] rounded-xl transition-all cursor-pointer whitespace-nowrap"
            >
              Làm bài kiểm tra 30 câu
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <WaveSimulator />
        </div>
      </section>

      {/* Full-width 4-column Progress & KPI Strip */}
      <section aria-label="Tiến độ học tập" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-sky-200/80 p-5">
          <div className="text-xs font-medium text-slate-500">Tiến độ ôn tập chung</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              {stats.percent}%
            </span>
            <span className="text-xs text-slate-500 tabular-nums">
              {stats.totalDone}/{stats.totalItems} mục
            </span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-sky-100 overflow-hidden">
            <div
              className="h-full bg-sky-600 rounded-full transition-all duration-300"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-sky-200/80 p-5">
          <div className="text-xs font-medium text-slate-500">Trắc nghiệm đã luyện</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              {stats.completedMcq}/{stats.totalMcq}
            </span>
            <span className="text-xs font-medium text-sky-700 tabular-nums">
              Đúng {stats.correctMcq} câu
            </span>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            Tự động lưu kết quả ngay trên trình duyệt
          </p>
        </div>

        <div className="bg-white rounded-xl border border-sky-200/80 p-5">
          <div className="text-xs font-medium text-slate-500">Bài tập tự luận</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              {stats.completedEssay}/{stats.totalEssay}
            </span>
            <span className="text-xs text-slate-500">bài đã hoàn thành</span>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            Gồm điền khuyết, nối câu và bài tập tính toán
          </p>
        </div>

        <div className="bg-white rounded-xl border border-sky-200/80 p-5">
          <div className="text-xs font-medium text-slate-500">Bài thi 30 câu gần nhất</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              {progress.lastExamResult ? `${progress.lastExamResult.record.score.toFixed(2)}/10` : 'Chưa thi'}
            </span>
            {progress.lastExamResult && (
              <span className="text-xs font-semibold text-sky-700">
                {progress.lastExamResult.record.rating}
              </span>
            )}
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            {progress.lastExamResult
              ? `${progress.lastExamResult.record.studentName} · ${progress.lastExamResult.record.className}`
              : 'Thang điểm 10 · Thời gian 45 phút'}
          </p>
        </div>
      </section>

      {/* Main Learning Functions */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Các chức năng học tập chính
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Lộ trình ôn tập bám sát tài liệu Sóng dọc – Sóng ngang chương trình Vật lí 11
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="group text-left bg-white hover:bg-[#F9FCFF] rounded-2xl border border-sky-200/80 hover:border-sky-400 p-6 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  3 cấp độ · {stats.totalMcq} câu hỏi
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                1. Ôn tập kiến thức trắc nghiệm
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Luyện tập theo 3 mức độ Nhận biết, Thông hiểu và Vận dụng. Hệ thống kiểm tra ngay lập tức và giải thích chi tiết từng phương án đúng, sai.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700">
              Vào ôn tập ngay
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('essay')}
            className="group text-left bg-white hover:bg-[#F9FCFF] rounded-2xl border border-sky-200/80 hover:border-sky-400 p-6 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                  <FileEdit className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Điền khuyết · Nối câu · Tính toán
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                2. Luyện tập tự luận chuyên sâu
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Chủ động trả lời các dạng bài điền khuyết, nối khái niệm, đọc đồ thị dao động kí, lò xo và tính khoảng cách cực đại – cực tiểu.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700">
              Bắt đầu luyện tự luận
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('exam')}
            className="group text-left bg-[#EBF4FF] hover:bg-[#E1EFFE] rounded-2xl border border-sky-300 p-6 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-sky-800">
                  30 câu · 45 phút · Thang điểm 10
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-sky-800 transition-colors">
                3. Kiểm tra cuối học kì I
              </h3>
              <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                Mô phỏng phòng thi thực tế với đồng hồ đếm ngược 45 phút, bảng điều hướng 30 câu theo ma trận chuẩn và trang phân tích kết quả chi tiết sau khi nộp bài.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800">
              Làm bài kiểm tra ngay
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('teacher')}
            className="group text-left bg-white hover:bg-[#F9FCFF] rounded-2xl border border-sky-200/80 hover:border-sky-400 p-6 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Lưu trữ thực tế trên máy chủ
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                4. Bảng kết quả dành cho giáo viên
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Theo dõi danh sách học sinh, lớp, thời gian hoàn thành, điểm số thực tế và xuất dữ liệu CSV phục vụ tổng kết ôn tập.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700">
              Mở bảng quản lý điểm
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
