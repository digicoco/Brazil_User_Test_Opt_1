import React from 'react';

interface SuccessBannerProps {
  message: string;
}

export const SuccessBanner: React.FC<SuccessBannerProps> = ({ message }) => {
  return (
    <div className="success-banner" role="status" aria-live="polite">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="success-banner__icon">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="success-banner__text">{message}</span>
    </div>
  );
};
