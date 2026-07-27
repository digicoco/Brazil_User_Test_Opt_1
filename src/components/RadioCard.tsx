import React from 'react';

interface RadioCardProps {
  id: string;
  name: string;
  title: string;
  description: string;
  selected: boolean;
  onChange: () => void;
  badge?: string;
  badgeType?: 'in-person' | 'virtual';
}

export const RadioCard: React.FC<RadioCardProps> = ({
  id,
  name,
  title,
  description,
  selected,
  onChange,
  badge,
  badgeType,
}) => {
  return (
    <label
      htmlFor={id}
      className={`radio-card ${selected ? 'radio-card--selected' : ''}`}
      role="radio"
      aria-checked={selected}
    >
      <div className="radio-card__header">
        <input
          type="radio"
          id={id}
          name={name}
          checked={selected}
          onChange={onChange}
          className="radio-card__input"
        />
        <div className="radio-card__content">
          <span className="radio-card__title">{title}</span>
          <span className="radio-card__description">{description}</span>
        </div>
      </div>
      {badge && (
        <div className={`radio-card__badge radio-card__badge--${badgeType || 'in-person'}`}>
          {badgeType === 'virtual' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 22h8M12 18v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          <span>{badge}</span>
        </div>
      )}
    </label>
  );
};
