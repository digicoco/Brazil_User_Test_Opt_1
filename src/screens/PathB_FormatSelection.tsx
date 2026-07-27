import React from 'react';
import { CONTENT } from '../constants/content';
import { RadioCard } from '../components/RadioCard';
import { ValidationError } from '../components/ValidationError';
import { FormatChoice } from '../types/scheduling';

interface PathBFormatSelectionProps {
  formatChoice: FormatChoice;
  onFormatChange: (choice: FormatChoice) => void;
  onContinue: () => void;
  onBack: () => void;
  validationError?: string;
}

export const PathBFormatSelection: React.FC<PathBFormatSelectionProps> = ({
  formatChoice,
  onFormatChange,
  onContinue,
  onBack,
  validationError,
}) => {
  return (
    <div className="screen">
      <button className="back-link" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {CONTENT.backLink}
      </button>

      <h1 className="screen__title">{CONTENT.pageTitle}</h1>

      <h2 className="screen__subtitle">{CONTENT.formatQuestion}</h2>

      <div className="radio-group" role="radiogroup" aria-label={CONTENT.formatQuestion}>
        <RadioCard
          id="format-virtual"
          name="format"
          title={CONTENT.virtualTitle}
          description={CONTENT.virtualDesc}
          selected={formatChoice === 'virtual'}
          onChange={() => onFormatChange('virtual')}
          badge={CONTENT.badgeVirtual}
          badgeType="virtual"
        />
        <RadioCard
          id="format-inperson"
          name="format"
          title={CONTENT.inPersonTitle}
          description={CONTENT.inPersonDesc}
          selected={formatChoice === 'in-person'}
          onChange={() => onFormatChange('in-person')}
          badge={CONTENT.badgeInPerson}
          badgeType="in-person"
        />
      </div>

      {validationError && <ValidationError message={validationError} />}
    </div>
  );
};
