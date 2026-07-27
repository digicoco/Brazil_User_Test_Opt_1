import React from 'react';

interface TransitionBannerProps {
  message: string;
}

export const TransitionBanner: React.FC<TransitionBannerProps> = ({ message }) => {
  return (
    <div className="transition-banner" role="status" aria-live="polite">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-banner__icon">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="transition-banner__text">{message}</span>
    </div>
  );
};
