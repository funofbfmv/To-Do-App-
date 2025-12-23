import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      <button
        onClick={handlePrevious}
        disabled={currentPage <= 1}
        className="
          p-3 rounded-xl
          bg-white/10 hover:bg-white/20
          border border-white/20
          text-white
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          transform hover:scale-110 active:scale-95 disabled:scale-100
          shadow-lg hover:shadow-xl
        "
        aria-label="Предыдущая страница"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
              w-12 h-12 rounded-xl
              font-medium text-sm
              transition-all duration-200
              transform hover:scale-110 active:scale-95
              shadow-lg hover:shadow-xl
              ${page === currentPage
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
                : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }
            `}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={currentPage >= totalPages}
        className="
          p-3 rounded-xl
          bg-white/10 hover:bg-white/20
          border border-white/20
          text-white
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          transform hover:scale-110 active:scale-95 disabled:scale-100
          shadow-lg hover:shadow-xl
        "
        aria-label="Следующая страница"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}