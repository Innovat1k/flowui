'use client';

import { use, useMemo } from 'react';

import { StepWrapper } from '@/components/tunnel/StepWrapper';
import { Step1Offer } from '@/components/steps/Step1Offer';
import { Step2Personalization } from '@/components/steps/Step2Personalization';
import { Step3Review } from '@/components/steps/Step3Review';

interface PageProps {
  params: Promise<{
    step: string;
  }>;
}

export default function TunnelStepPage({ params }: PageProps) {
  const { step } = use(params);

  const currentStep = Number(step);

  const stepComponent = useMemo(() => {
    switch (currentStep) {
      case 1:
        return <Step1Offer />;
      case 2:
        return <Step2Personalization />;
      case 3:
        return <Step3Review />;
      default:
        return <Step1Offer />;
    }
  }, [currentStep]);

  return (
    <StepWrapper
      stepKey={currentStep}
    >
      {stepComponent}
    </StepWrapper>
  );
}