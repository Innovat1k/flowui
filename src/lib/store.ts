import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { type TFormData } from '@/types/tunnel';
import { step1Schema, step2Schema } from './schemas';

// Current stage (1, 2 or 3)
export const currentStepAtom = atom(1);

// Form data (persisted in sessionStorage)
const initialFormData: TFormData = {
  email: '',
  plan: 'basic',
  features: [],
  companyName: '',
};

export const formDataAtom = atomWithStorage<TFormData>('flowui_form_data', initialFormData, undefined, {
  getOnInit: true,
});

// Derived atom: Can we move on to the next step?
export const canProceedAtom = atom((get) => {
  const step = get(currentStepAtom);
  const data = get(formDataAtom);

  if (step === 1) {
    return step1Schema.safeParse({ email: data.email }).success;
  }
  if (step === 2) {
    return step2Schema.safeParse({ 
      plan: data.plan, 
      features: data.features, 
      companyName: data.companyName 
    }).success;
  }
  
  return true;
});