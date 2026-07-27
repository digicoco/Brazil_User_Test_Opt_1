import React from 'react';
import { AppHeader } from './components/AppHeader';
import { LearnMoreModal } from './components/LearnMoreModal';
import { IntroScreen } from './screens/IntroScreen';
import { PathASchedule } from './screens/PathA_Schedule';
import { PathBFormatSelection } from './screens/PathB_FormatSelection';
import { PathBOnboardingSchedule } from './screens/PathB_OnboardingSchedule';
import { PathBMedicalSchedule } from './screens/PathB_MedicalSchedule';
import { ConfirmationScreen } from './screens/ConfirmationScreen';
import { useSchedulingFlow } from './hooks/useSchedulingFlow';
import { CONTENT } from './constants/content';

const App: React.FC = () => {
  const {
    state,
    setDuration,
    setFormat,
    setCombinedSlot,
    setOnboardingSlot,
    setMedicalSlot,
    toggleModal,
    goBack,
    confirmAndContinue,
  } = useSchedulingFlow();

  const handleNextTask = () => {
    alert('Fim do protótipo. Obrigado por participar!');
  };

  const getActionBar = (): {
    label: string;
    onClick: () => void;
    disabled: boolean;
  } => {
    switch (state.currentStep) {
      case 'intro':
        return {
          label: CONTENT.confirmButton,
          onClick: confirmAndContinue,
          disabled: !state.durationChoice,
        };
      case 'path-a-schedule':
        return {
          label: CONTENT.confirmButton,
          onClick: confirmAndContinue,
          disabled: !state.selectedCombinedSlot,
        };
      case 'path-b-format':
        return {
          label: CONTENT.confirmButton,
          onClick: confirmAndContinue,
          disabled: !state.formatChoice,
        };
      case 'path-b-onboarding-schedule':
        return {
          label: CONTENT.confirmButton,
          onClick: confirmAndContinue,
          disabled: !state.selectedOnboardingSlot,
        };
      case 'path-b-medical-schedule':
        return {
          label: CONTENT.confirmButton,
          onClick: confirmAndContinue,
          disabled: !state.selectedMedicalSlot,
        };
      case 'confirmation':
        return {
          label: CONTENT.nextTaskButton,
          onClick: handleNextTask,
          disabled: false,
        };
      default:
        return { label: CONTENT.confirmButton, onClick: confirmAndContinue, disabled: false };
    }
  };

  const renderScreen = () => {
    switch (state.currentStep) {
      case 'intro':
        return (
          <IntroScreen
            durationChoice={state.durationChoice}
            onDurationChange={setDuration}
            onLearnMore={toggleModal}
            onContinue={confirmAndContinue}
            validationError={state.validationErrors.duration}
          />
        );
      case 'path-a-schedule':
        return (
          <PathASchedule
            selectedSlot={state.selectedCombinedSlot}
            onSlotSelect={setCombinedSlot}
            onContinue={confirmAndContinue}
            onBack={goBack}
            validationError={state.validationErrors.slot}
          />
        );
      case 'path-b-format':
        return (
          <PathBFormatSelection
            formatChoice={state.formatChoice}
            onFormatChange={setFormat}
            onContinue={confirmAndContinue}
            onBack={goBack}
            validationError={state.validationErrors.format}
          />
        );
      case 'path-b-onboarding-schedule':
        return (
          <PathBOnboardingSchedule
            formatChoice={state.formatChoice}
            selectedSlot={state.selectedOnboardingSlot}
            onSlotSelect={setOnboardingSlot}
            onContinue={confirmAndContinue}
            onBack={goBack}
            validationError={state.validationErrors.slot}
          />
        );
      case 'path-b-medical-schedule':
        return (
          <PathBMedicalSchedule
            formatChoice={state.formatChoice}
            selectedSlot={state.selectedMedicalSlot}
            onSlotSelect={setMedicalSlot}
            onContinue={confirmAndContinue}
            onBack={goBack}
            validationError={state.validationErrors.slot}
          />
        );
      case 'confirmation':
        return <ConfirmationScreen />;
      default:
        return null;
    }
  };

  return (
    <div className="phone-stage">
      <div className="phone-frame">
        <div className="phone-notch" aria-hidden="true">
          <span className="phone-notch__speaker" />
          <span className="phone-notch__camera" />
        </div>
        <div className="phone-screen">
          <div className="app-container">
            <AppHeader />
            <main className="app-main">{renderScreen()}</main>
            <div className="phone-action-bar">
              {(() => {
                const action = getActionBar();
                return (
                  <button
                    className={`btn btn--primary btn--full-width ${
                      action.disabled ? 'btn--disabled' : ''
                    }`}
                    onClick={action.onClick}
                    aria-disabled={action.disabled}
                  >
                    {action.label}
                  </button>
                );
              })()}
            </div>
            <LearnMoreModal
              isOpen={state.showLearnMoreModal}
              onClose={toggleModal}
            />
          </div>
        </div>
        <div className="phone-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
};

export default App;
