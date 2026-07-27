import React from 'react';
import { CONTENT } from '../constants/content';
import { SuccessBanner } from '../components/SuccessBanner';

export const ConfirmationScreen: React.FC = () => {
  return (
    <div className="screen">
      <h1 className="screen__title">{CONTENT.confirmationTitle}</h1>

      <div className="moderator-card">
        <div className="moderator-card__content">
          <p>{CONTENT.moderatorInstruction}</p>
        </div>
        <div className="moderator-card__icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M8 7h8M8 11h8M8 15h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      <SuccessBanner message={CONTENT.confirmationBanner} />
    </div>
  );
};
