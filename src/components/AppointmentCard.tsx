import React from 'react';
import { AppointmentSlot } from '../types/scheduling';
import { CONTENT } from '../constants/content';

interface AppointmentCardProps {
  slot: AppointmentSlot;
  selected: boolean;
  onSelect: (id: string) => void;
  name: string;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  slot,
  selected,
  onSelect,
  name,
}) => {
  return (
    <label
      htmlFor={`slot-${slot.id}`}
      className={`appointment-card ${selected ? 'appointment-card--selected' : ''}`}
      role="radio"
      aria-checked={selected}
    >
      <div className="appointment-card__radio">
        <input
          type="radio"
          id={`slot-${slot.id}`}
          name={name}
          checked={selected}
          onChange={() => onSelect(slot.id)}
          className="appointment-card__input"
        />
      </div>
      <div className="appointment-card__content">
        <div className="appointment-card__date">{slot.displayDate}</div>

        <div className="appointment-card__detail">
          <span className="appointment-card__label">{CONTENT.languagesLabel}</span>
          <span>{slot.languages.join(', ')}</span>
        </div>

        <div className="appointment-card__detail">
          <span className="appointment-card__label">{CONTENT.timeLabel}</span>
          <span>{slot.startTime} - {slot.endTime}</span>
        </div>

        {slot.type === 'in-person' && slot.location.fullAddress && (
          <div className="appointment-card__detail">
            <span className="appointment-card__label">{CONTENT.locationLabel}</span>
            <span>{slot.location.fullAddress}</span>
          </div>
        )}

        <div className={`appointment-card__badge appointment-card__badge--${slot.type}`}>
          {slot.type === 'virtual' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 22h8M12 18v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          <span>{slot.typeBadge}</span>
        </div>
      </div>
    </label>
  );
};
