import React, { useEffect, useRef } from 'react';
import { CONTENT } from '../constants/content';

interface LearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LearnMoreModal: React.FC<LearnMoreModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal-container"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="learn-more-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="learn-more-title" className="modal-container__title">
          {CONTENT.modalTitle}
        </h2>
        <p className="modal-container__paragraph">{CONTENT.modalParagraph1}</p>
        <p className="modal-container__paragraph">{CONTENT.modalParagraph2}</p>
        <button
          ref={closeButtonRef}
          className="btn btn--secondary btn--full-width"
          onClick={onClose}
        >
          {CONTENT.modalClose}
        </button>
      </div>
    </div>
  );
};
