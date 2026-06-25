'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAtom, useSetAtom } from 'jotai';
import { currentStepAtom, formDataAtom } from '@/lib/store';
import { Step1Offer } from '@/components/steps/Step1Offer';

export default function TunnelStepPage() {
  const params = useParams();
  const router = useRouter();
  const setCurrentStep = useSetAtom(currentStepAtom);
  const [currentStep] = useAtom(currentStepAtom);
  const formData = useAtom(formDataAtom);

  const stepParam = params.step as string;
  const stepNumber = parseInt(stepParam, 10);

  // URL Synchronization -> Jotai Status
  useEffect(() => {
    if (isNaN(stepNumber) || stepNumber < 1 || stepNumber > 3) {
      router.replace('/tunnel/1');
      return;
    }

    if (stepNumber !== currentStep) {
      setCurrentStep(stepNumber);
    }
  }, [stepNumber, currentStep, setCurrentStep, router]);

  // Conditional rendering based on Jotai state (which is now in sync with the URL)
  switch (currentStep) {
    case 1:
      return <Step1Offer />;
    case 2:
      return (
        <div className="text-center text-slate-500 py-10">
          <p className="text-xl font-semibold">Étape 2 : Personnalisation</p>
          <p className="mt-2">(En cours de développement - Day 5)</p>
        </div>
      );
    case 3:
      return (
        <div className="text-center text-slate-500 py-10">
          <p className="text-xl font-semibold">Étape 3 : Récapitulatif</p>
          <p className="mt-2">(En cours de développement - Day 5)</p>
        </div>
      );
    default:
      return null;
  }
}