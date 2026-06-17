export type TPlan = 'basic' | 'pro' | 'enterprise';

export type TFormData = {
  email: string;
  plan: TPlan;
  features: string[];
  companyName?: string;
};

export type TStep = {
  id: number;
  title: string;
  description: string;
};