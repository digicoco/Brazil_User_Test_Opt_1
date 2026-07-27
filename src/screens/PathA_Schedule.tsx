import React from 'react';
import { CONTENT } from '../constants/content';
import { AppointmentCard } from '../components/AppointmentCard';
import { ValidationError } from '../components/ValidationError';
import { MOCK_COMBINED_SLOTS } from '../data/mockAppointments';

interface PathAScheduleProps {
  selectedSlot: string | null;
  onSlotSelect: (id: string) => void;
  onContinue: () => void;
  onBack: () => void;
  validationError?: string;
}

export const PathASchedule: React.FC<PathAScheduleProps> = ({
  selectedSlot,
  onSlotSelect,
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

      <h2 className="screen__subtitle">{CONTENT.selectCombined}</h2>

      <div className="appointment-list" role="radiogroup" aria-label={CONTENT.selectCombined}>
        {MOCK_COMBINED_SLOTS.map((slot) => (
          <AppointmentCard
            key={slot.id}
            slot={slot}
            selected={selectedSlot === slot.id}
            onSelect={onSlotSelect}
            name="combined-slot"
          />
        ))}
      </div>

      {validationError && <ValidationError message={validationError} />}
    </div>
  );
};
