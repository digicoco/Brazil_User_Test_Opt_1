import React from 'react';

interface BottomActionBarProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export const BottomActionBar: React.FC<BottomActionBarProps> = ({
  label,
  onClick,
  disabled = false,
}) => {
  return (
    <div className="bottom-action-bar">
      <button
        className={`btn btn--primary btn--full-width ${disabled ? 'btn--disabled' : ''}`}
        onClick={onClick}
        aria-disabled={disabled}
      >
        {label}
      </button>
    </div>
  );
};
