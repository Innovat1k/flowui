import { useState, useCallback } from "react";
import { useSetAtom } from "jotai";
import { formDataAtom } from "@/lib/store";
import { deployWorkspace } from "@/lib/services/deployService";
import type { TFormData } from "@/types/tunnel";

const INITIAL_FORM_DATA: TFormData = {
  email: "",
  plan: "basic",
  features: [],
  companyName: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

// Orchestrates workspace deployment with status tracking and form reset on success
export function useDeployWorkspace() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [userEmail, setUserEmail] = useState<string>("");

  const setFormData = useSetAtom(formDataAtom);

  const deploy = useCallback(
    async (data: TFormData) => {
      setStatus("submitting");
      setErrorMessage("");

      try {
        await deployWorkspace(data);

        setUserEmail(data.email);

        setStatus("success");

        setFormData(INITIAL_FORM_DATA);
      } catch (error) {
        setStatus("error");

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
        );
      }
    },
    [setFormData],
  );

  return {
    status,
    errorMessage,
    deploy,
    userEmail,
  };
}
