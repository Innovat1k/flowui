'use client';

import { use, useEffect, useMemo, useRef } from 'react';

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

  const previousStep = useRef(currentStep);

  let direction: -1 | 0 | 1 = 0;

  if (currentStep > previousStep.current) {
    direction = 1;
  } else if (currentStep < previousStep.current) {
    direction = -1;
  }

  useEffect(() => {
    previousStep.current = currentStep;
  }, [currentStep]);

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
      direction={direction}
    >
      {stepComponent}
    </StepWrapper>
  );
}