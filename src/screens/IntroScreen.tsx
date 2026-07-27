import React from 'react';
import { CONTENT } from '../constants/content';
import { RadioCard } from '../components/RadioCard';
import { ValidationError } from '../components/ValidationError';
import { DurationChoice } from '../types/scheduling';
import workerIllustration from '../assets/worker.png';

interface IntroScreenProps {
  durationChoice: DurationChoice;
  onDurationChange: (choice: DurationChoice) => void;
  onLearnMore: () => void;
  onContinue: () => void;
  validationError?: string;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  durationChoice,
  onDurationChange,
  onLearnMore,
  onContinue,
  validationError,
}) => {
  return (
    <div className="screen">
      <h1 className="screen__title">{CONTENT.pageTitle}</h1>

      <div className="info-card">
        <div className="info-card__content">
          <p className="info-card__headline">{CONTENT.infoCardTitle}</p>
          <p className="info-card__body">{CONTENT.infoCardBody}</p>
          <button className="link-button" onClick={onLearnMore}>
            {CONTENT.learnMoreLink}
          </button>
        </div>
        <div className="info-card__illustration" aria-hidden="true">
          <img src={workerIllustration} alt="" className="info-card__illustration-img" />
        </div>
      </div>

      <h2 className="screen__subtitle">{CONTENT.durationQuestion}</h2>

      <div className="radio-group" role="radiogroup" aria-labelledby="duration-question">
        <RadioCard
          id="duration-single"
          name="duration"
          title={CONTENT.singleSessionTitle}
          description={CONTENT.singleSessionDesc}
          selected={durationChoice === 'single'}
          onChange={() => onDurationChange('single')}
        />
        <RadioCard
          id="duration-split"
          name="duration"
          title={CONTENT.splitSessionTitle}
          description={CONTENT.splitSessionDesc}
          selected={durationChoice === 'split'}
          onChange={() => onDurationChange('split')}
        />
      </div>

      {validationError && <ValidationError message={validationError} />}
    </div>
  );
};
