import React, { useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, Search, Trash2, Users } from 'lucide-react';
import type { ExamResultRecord } from '../data/types';

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}p ${String(s).padStart(2, '0')}s`;
}

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export const TeacherPage: React.FC = () => {
  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [classFilter, setClassFilter] = useState<string>('all');

  const fetchResults = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/exam-results');
      if (!res.ok) throw new Error('Không thể tải dữ liệu từ máy chủ.');
      const data = await res.json();
      setResults(Array.isArray(data.results) ? data.results : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đã xảy ra lỗi khi tải danh sách.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const uniqueClasses = useMemo(() => {
    const set = new Set<string>();
    results.forEach((r) => {
      if (r.className.trim()) set.add(r.className.trim());
    });
    return Array.from(set).sort();
  }, [results]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return results.filter((r) => {
      const matchClass =
        classFilter === 'all' || r.className.toLowerCase() === classFilter.toLowerCase();
      const matchSearch =
        !q ||
        r.studentName.toLowerCase().includes(q) ||
        r.className.toLowerCase().includes(q);
      return matchClass && matchSearch;
    });
  }, [results, searchQuery, classFilter]);

  const summary = useMemo(() => {
    if (filtered.length === 0) {
      return { count: 0, avgScore: 0, maxScore: 0, passRate: 0 };
    }
    const sum = filtered.reduce((acc, r) => acc + r.score, 0);
    const maxScore = Math.max(...filtered.map((r) => r.score));
    const passed = filtered.filter((r) => r.score >= 5).length;
    return {
      count: filtered.length,
      avgScore: sum / filtered.length,
      maxScore,
      passRate: Math.round((passed / filtered.length) * 100),
    };
  }, [filtered]);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/exam-results/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Không thể xóa bản ghi.');
      setResults((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi khi xóa bản ghi.');
    }
  };

  const handleExportCsv = () => {
    if (filtered.length === 0) return;
    const headers = [
      'STT',
      'Họ và tên',
      'Lớp',
      'Số câu đúng',
      'Số câu sai',
      'Chưa làm',
      'Điểm',
      'Xếp loại',
      'Thời gian làm bài (giây)',
      'Thời điểm nộp',
    ];
    const rows = filtered.map((r, i) => [
      i + 1,
      `"${r.studentName.replace(/"/g, '""')}"`,
      `"${r.className.replace(/"/g, '""')}"`,
      r.correctCount,
      r.wrongCount,
      r.unansweredCount,
      r.score.toFixed(2),
      `"${r.rating}"`,
      r.durationSeconds,
      `"${formatDateTime(r.submittedAt)}"`,
    ]);
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ket-qua-kiem-tra-vat-li-11.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-sky-700">
            Quản lý kết quả kiểm tra · Lưu trữ thực tế
          </div>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Danh sách điểm kiểm tra học sinh
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={fetchResults}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-sky-50 border border-sky-200 rounded-xl cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4" />
            Làm mới
          </button>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={handleExportCsv}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl whitespace-nowrap ${
              filtered.length > 0
                ? 'text-white bg-sky-600 hover:bg-sky-700 cursor-pointer'
                : 'text-slate-400 bg-slate-100 cursor-not-allowed'
            }`}
          >
            <Download className="w-4 h-4" />
            Xuất file CSV
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-sky-200/80 p-4">
          <div className="text-xs text-slate-500">Tổng lượt nộp bài</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {summary.count}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-sky-200/80 p-4">
          <div className="text-xs text-slate-500">Điểm trung bình</div>
          <div className="mt-1 font-display text-2xl font-bold text-sky-700 tabular-nums">
            {summary.avgScore.toFixed(2)}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-sky-200/80 p-4">
          <div className="text-xs text-slate-500">Điểm cao nhất</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {summary.maxScore.toFixed(2)}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-sky-200/80 p-4">
          <div className="text-xs text-slate-500">Tỉ lệ đạt (≥ 5,0 điểm)</div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
            {summary.passRate}%
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-sky-200 p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm theo họ tên học sinh hoặc lớp..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-sky-200 bg-[#F8FBFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          aria-label="Lọc theo lớp"
          className="px-3.5 py-2 text-sm rounded-xl border border-sky-200 bg-[#F8FBFF] text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer sm:w-48"
        >
          <option value="all">Tất cả các lớp</option>
          {uniqueClasses.map((cls) => (
            <option key={cls} value={cls}>
              Lớp {cls}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800">
          {error}
        </div>
      )}

      {/* Results Table */}
      <div className="bg-white rounded-2xl border border-sky-200 overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Đang tải dữ liệu kết quả kiểm tra...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Chưa có bài thi nào được nộp
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Danh sách này chỉ hiển thị các bài kiểm tra thực tế đã được học sinh hoàn thành và nộp qua hệ thống (không dùng dữ liệu giả lập).
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F5F9FF] border-b border-sky-100 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">STT</th>
                  <th className="py-3.5 px-4">Họ và tên</th>
                  <th className="py-3.5 px-4">Lớp</th>
                  <th className="py-3.5 px-4 text-right">Đúng / 30</th>
                  <th className="py-3.5 px-4 text-right">Điểm</th>
                  <th className="py-3.5 px-4">Xếp loại</th>
                  <th className="py-3.5 px-4">Thời gian làm</th>
                  <th className="py-3.5 px-4">Thời điểm nộp</th>
                  <th className="py-3.5 px-4 text-right">Xóa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-100">
                {filtered.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-[#F9FCFF] transition-colors">
                    <td className="py-3.5 px-4 tabular-nums text-slate-500">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {item.studentName}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{item.className}</td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700">
                      {item.correctCount}/30
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-sky-700">
                      {item.score.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">{item.rating}</td>
                    <td className="py-3.5 px-4 tabular-nums text-slate-600">
                      {formatDuration(item.durationSeconds)}
                    </td>
                    <td className="py-3.5 px-4 tabular-nums text-slate-500">
                      {formatDateTime(item.submittedAt)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                        aria-label={`Xóa kết quả của ${item.studentName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
