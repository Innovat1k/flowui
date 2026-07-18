// "use client";

// import { Step1Offer } from "@/components/steps/Step1Offer";
// import { Step2Personalization } from "@/components/steps/Step2Personalization";
// import { useStepNavigation } from "@/hooks/useStepNavigation";
// import { Step3Review } from "@/components/steps/Step3Review";

// export default function TunnelStepPage() {
//   const { currentStep } = useStepNavigation();

//   // Conditional rendering based on Jotai state (which is now in sync with the URL)
//   switch (currentStep) {
//     case 1:
//       return <Step1Offer />;
//     case 2:
//       return <Step2Personalization />;
//     case 3:
//       return <Step3Review />;
//     default:
//       return null;
//   }
// }


"use client";

import { use } from "react";
import { Step1Offer } from "@/components/steps/Step1Offer";
import { Step2Personalization } from "@/components/steps/Step2Personalization";
import { Step3Review } from "@/components/steps/Step3Review";

type TunnelStepPageProps = {
  params: Promise<{
    step: string;
  }>;
};

export default function TunnelStepPage({ params }: TunnelStepPageProps) {
  const { step } = use(params);
  const currentStep = Number(step);

  switch (currentStep) {
    case 1:
      return <Step1Offer />;

    case 2:
      return <Step2Personalization />;

    case 3:
      return <Step3Review />;

    default:
      return null;
  }
}