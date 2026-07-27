import { useCallback, useReducer } from 'react';
import {
  DurationChoice,
  FlowStep,
  FormatChoice,
  SchedulingFlowState,
} from '../types/scheduling';
import { CONTENT } from '../constants/content';

type Action =
  | { type: 'SET_DURATION'; payload: DurationChoice }
  | { type: 'SET_FORMAT'; payload: FormatChoice }
  | { type: 'SET_COMBINED_SLOT'; payload: string }
  | { type: 'SET_ONBOARDING_SLOT'; payload: string }
  | { type: 'SET_MEDICAL_SLOT'; payload: string }
  | { type: 'TOGGLE_MODAL' }
  | { type: 'NAVIGATE'; payload: FlowStep }
  | { type: 'SET_ERROR'; payload: { key: string; message: string } }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'GO_BACK' };

const initialState: SchedulingFlowState = {
  currentStep: 'intro',
  durationChoice: null,
  formatChoice: null,
  selectedOnboardingSlot: null,
  selectedMedicalSlot: null,
  selectedCombinedSlot: null,
  showLearnMoreModal: false,
  validationErrors: {},
};

function getBackStep(currentStep: FlowStep, state: SchedulingFlowState): FlowStep {
  switch (currentStep) {
    case 'path-a-schedule':
      return 'intro';
    case 'path-b-format':
      return 'intro';
    case 'path-b-onboarding-schedule':
      return 'path-b-format';
    case 'path-b-medical-schedule':
      return 'path-b-onboarding-schedule';
    case 'confirmation':
      return state.durationChoice === 'single'
        ? 'path-a-schedule'
        : 'path-b-medical-schedule';
    default:
      return 'intro';
  }
}

function reducer(state: SchedulingFlowState, action: Action): SchedulingFlowState {
  switch (action.type) {
    case 'SET_DURATION':
      return {
        ...state,
        durationChoice: action.payload,
        validationErrors: {},
      };
    case 'SET_FORMAT':
      return {
        ...state,
        formatChoice: action.payload,
        validationErrors: {},
      };
    case 'SET_COMBINED_SLOT':
      return {
        ...state,
        selectedCombinedSlot: action.payload,
        validationErrors: {},
      };
    case 'SET_ONBOARDING_SLOT':
      return {
        ...state,
        selectedOnboardingSlot: action.payload,
        validationErrors: {},
      };
    case 'SET_MEDICAL_SLOT':
      return {
        ...state,
        selectedMedicalSlot: action.payload,
        validationErrors: {},
      };
    case 'TOGGLE_MODAL':
      return { ...state, showLearnMoreModal: !state.showLearnMoreModal };
    case 'NAVIGATE':
      return { ...state, currentStep: action.payload, validationErrors: {} };
    case 'SET_ERROR':
      return {
        ...state,
        validationErrors: {
          ...state.validationErrors,
          [action.payload.key]: action.payload.message,
        },
      };
    case 'CLEAR_ERRORS':
      return { ...state, validationErrors: {} };
    case 'GO_BACK':
      return {
        ...state,
        currentStep: getBackStep(state.currentStep, state),
        validationErrors: {},
      };
    default:
      return state;
  }
}

export function useSchedulingFlow() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setDuration = useCallback((choice: DurationChoice) => {
    dispatch({ type: 'SET_DURATION', payload: choice });
  }, []);

  const setFormat = useCallback((choice: FormatChoice) => {
    dispatch({ type: 'SET_FORMAT', payload: choice });
  }, []);

  const setCombinedSlot = useCallback((slotId: string) => {
    dispatch({ type: 'SET_COMBINED_SLOT', payload: slotId });
  }, []);

  const setOnboardingSlot = useCallback((slotId: string) => {
    dispatch({ type: 'SET_ONBOARDING_SLOT', payload: slotId });
  }, []);

  const setMedicalSlot = useCallback((slotId: string) => {
    dispatch({ type: 'SET_MEDICAL_SLOT', payload: slotId });
  }, []);

  const toggleModal = useCallback(() => {
    dispatch({ type: 'TOGGLE_MODAL' });
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: 'GO_BACK' });
    window.scrollTo(0, 0);
  }, []);

  const confirmAndContinue = useCallback(() => {
    const { currentStep, durationChoice, formatChoice, selectedCombinedSlot, selectedOnboardingSlot, selectedMedicalSlot } = state;

    switch (currentStep) {
      case 'intro':
        if (!durationChoice) {
          dispatch({
            type: 'SET_ERROR',
            payload: { key: 'duration', message: CONTENT.durationError },
          });
          return;
        }
        dispatch({
          type: 'NAVIGATE',
          payload: durationChoice === 'single' ? 'path-a-schedule' : 'path-b-format',
        });
        break;

      case 'path-a-schedule':
        if (!selectedCombinedSlot) {
          dispatch({
            type: 'SET_ERROR',
            payload: { key: 'slot', message: CONTENT.slotError },
          });
          return;
        }
        dispatch({ type: 'NAVIGATE', payload: 'confirmation' });
        break;

      case 'path-b-format':
        if (!formatChoice) {
          dispatch({
            type: 'SET_ERROR',
            payload: { key: 'format', message: CONTENT.formatError },
          });
          return;
        }
        dispatch({ type: 'NAVIGATE', payload: 'path-b-onboarding-schedule' });
        break;

      case 'path-b-onboarding-schedule':
        if (!selectedOnboardingSlot) {
          dispatch({
            type: 'SET_ERROR',
            payload: { key: 'slot', message: CONTENT.slotError },
          });
          return;
        }
        dispatch({ type: 'NAVIGATE', payload: 'path-b-medical-schedule' });
        break;

      case 'path-b-medical-schedule':
        if (!selectedMedicalSlot) {
          dispatch({
            type: 'SET_ERROR',
            payload: { key: 'slot', message: CONTENT.slotError },
          });
          return;
        }
        dispatch({ type: 'NAVIGATE', payload: 'confirmation' });
        break;

      default:
        break;
    }
    window.scrollTo(0, 0);
  }, [state]);

  return {
    state,
    setDuration,
    setFormat,
    setCombinedSlot,
    setOnboardingSlot,
    setMedicalSlot,
    toggleModal,
    goBack,
    confirmAndContinue,
  };
}
