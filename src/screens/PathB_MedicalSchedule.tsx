import React from 'react';
import { CONTENT } from '../constants/content';
import { AppointmentCard } from '../components/AppointmentCard';
import { TransitionBanner } from '../components/TransitionBanner';
import { ValidationError } from '../components/ValidationError';
import { MOCK_MEDICAL_SLOTS } from '../data/mockAppointments';
import { FormatChoice } from '../types/scheduling';

interface PathBMedicalScheduleProps {
  formatChoice: FormatChoice;
  selectedSlot: string | null;
  onSlotSelect: (id: string) => void;
  onContinue: () => void;
  onBack: () => void;
  validationError?: string;
}

export const PathBMedicalSchedule: React.FC<PathBMedicalScheduleProps> = ({
  formatChoice,
  selectedSlot,
  onSlotSelect,
  onContinue,
  onBack,
  validationError,
}) => {
  const transitionMessage =
    formatChoice === 'virtual'
      ? CONTENT.transitionVirtual
      : CONTENT.transitionInPerson;

  return (
    <div className="screen">
      <button className="back-link" onClick={onBack}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {CONTENT.backLink}
      </button>

      <h1 className="screen__title">{CONTENT.medicalPageTitle}</h1>

      <TransitionBanner message={transitionMessage} />

      <h2 className="screen__subtitle">{CONTENT.selectMedical}</h2>

      <div className="appointment-list" role="radiogroup" aria-label={CONTENT.selectMedical}>
        {MOCK_MEDICAL_SLOTS.map((slot) => (
          <AppointmentCard
            key={slot.id}
            slot={slot}
            selected={selectedSlot === slot.id}
            onSelect={onSlotSelect}
            name="medical-slot"
          />
        ))}
      </div>

      {validationError && <ValidationError message={validationError} />}
    </div>
  );
};
