import React from 'react';

export const AppHeader: React.FC = () => {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <button className="app-header__menu" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <span className="app-header__logo">
          amazon<span className="app-header__logo-divider">|</span>jobs
        </span>
      </div>
      <button className="app-header__search" aria-label="Buscar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
          <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
    </header>
  );
};
