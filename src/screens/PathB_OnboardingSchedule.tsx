import React from 'react';
import { CONTENT } from '../constants/content';
import { AppointmentCard } from '../components/AppointmentCard';
import { ValidationError } from '../components/ValidationError';
import {
  MOCK_VIRTUAL_ONBOARDING_SLOTS,
  MOCK_INPERSON_ONBOARDING_SLOTS,
} from '../data/mockAppointments';
import { FormatChoice } from '../types/scheduling';

interface PathBOnboardingScheduleProps {
  formatChoice: FormatChoice;
  selectedSlot: string | null;
  onSlotSelect: (id: string) => void;
  onContinue: () => void;
  onBack: () => void;
  validationError?: string;
}

export const PathBOnboardingSchedule: React.FC<PathBOnboardingScheduleProps> = ({
  formatChoice,
  selectedSlot,
  onSlotSelect,
  onContinue,
  onBack,
  validationError,
}) => {
  const slots =
    formatChoice === 'virtual'
      ? MOCK_VIRTUAL_ONBOARDING_SLOTS
      : MOCK_INPERSON_ONBOARDING_SLOTS;

  return (
    <div className="screen">
      <button className="back-link" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {CONTENT.backLink}
      </button>

      <h1 className="screen__title">{CONTENT.pageTitle}</h1>

      <h2 className="screen__subtitle">{CONTENT.selectOnboarding}</h2>

      <div className="appointment-list" role="radiogroup" aria-label={CONTENT.selectOnboarding}>
        {slots.map((slot) => (
          <AppointmentCard
            key={slot.id}
            slot={slot}
            selected={selectedSlot === slot.id}
            onSelect={onSlotSelect}
            name="onboarding-slot"
          />
        ))}
      </div>

      {validationError && <ValidationError message={validationError} />}
    </div>
  );
};
