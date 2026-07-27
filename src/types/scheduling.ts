export interface AppointmentLocation {
  name: string;
  street: string;
  number: string;
  city: string;
  state: string;
  country: string;
  cep: string;
  fullAddress: string;
}

export interface AppointmentSlot {
  id: string;
  date: string;
  displayDate: string;
  startTime: string;
  endTime: string;
  durationMinutes: 30 | 60;
  languages: string[];
  location: AppointmentLocation;
  type: 'in-person' | 'virtual';
  typeBadge: string;
}

export type DurationChoice = 'single' | 'split' | null;
export type FormatChoice = 'virtual' | 'in-person' | null;
export type FlowStep =
  | 'intro'
  | 'path-a-schedule'
  | 'path-b-format'
  | 'path-b-onboarding-schedule'
  | 'path-b-medical-schedule'
  | 'confirmation';

export interface SchedulingFlowState {
  currentStep: FlowStep;
  durationChoice: DurationChoice;
  formatChoice: FormatChoice;
  selectedOnboardingSlot: string | null;
  selectedMedicalSlot: string | null;
  selectedCombinedSlot: string | null;
  showLearnMoreModal: boolean;
  validationErrors: Record<string, string>;
}
