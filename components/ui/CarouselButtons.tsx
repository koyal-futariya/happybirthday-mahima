import React from 'react';

const buttonStyles = `
  absolute top-1/2 -translate-y-1/2 z-10
  w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg
  flex items-center justify-center
  text-gray-800 hover:text-rose-500
  transition-all duration-200
  focus:outline-none focus:ring-2 focus:ring-rose-500
  disabled:opacity-50 disabled:cursor-not-allowed
`;

export const PrevButton = ({ enabled, onClick }: { enabled: boolean; onClick: () => void }) => (
  <button
    className={`${buttonStyles} left-2 md:left-4`}
    onClick={onClick}
    disabled={!enabled}
    aria-label="Previous slide"
  >
    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  </button>
);

export const NextButton = ({ enabled, onClick }: { enabled: boolean; onClick: () => void }) => (
  <button
    className={`${buttonStyles} right-2 md:right-4`}
    onClick={onClick}
    disabled={!enabled}
    aria-label="Next slide"
  >
    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </button>
);
