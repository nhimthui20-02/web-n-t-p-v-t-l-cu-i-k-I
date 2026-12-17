import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppPage = 'home' | 'practice' | 'essay' | 'exam' | 'results' | 'review' | 'teacher';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  isExamLocked?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, isExamLocked }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppPage; label: string }[] = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'practice', label: 'Ôn tập' },
    { id: 'essay', label: 'Tự luận' },
    { id: 'exam', label: 'Kiểm tra' },
    { id: 'teacher', label: 'Giáo viên' },
  ];

  const handleNav = (id: AppPage) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-sky-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line wordmark) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md px-1 py-1"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="8" fill="#E0F2FE" />
            <path
              d="M4 14C6.2 8.5 8.4 8.5 10.6 14C12.8 19.5 15 19.5 17.2 14C19.4 8.5 21.6 8.5 24 14"
              stroke="#0284C7"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900">
            Physics Master
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const active =
              currentPage === item.id ||
              (item.id === 'exam' && (currentPage === 'results' || currentPage === 'review'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded ${
                  active
                    ? 'text-sky-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-sky-600 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('exam')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
          >
            {isExamLocked ? 'Đang làm bài' : 'Vào thi ngay'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-sky-200 text-slate-700 hover:bg-sky-50 cursor-pointer"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-sky-100 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active ? 'bg-sky-50 text-sky-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('exam')}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer"
          >
            Vào thi ngay
          </button>
        </div>
      )}
    </header>
  );
};
