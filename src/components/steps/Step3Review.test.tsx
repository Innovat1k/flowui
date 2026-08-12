import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "jotai";
import { useHydrateAtoms } from "jotai/utils";
import { Step3Review } from "./Step3Review";
import { formDataAtom } from "@/lib/store";
import type { TFormData } from "@/types/tunnel";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock("@/hooks/useReducedMotion", () => ({
  useReducedMotion: () => ({
    getSnapshot: vi.fn(),
  }),
}));

const mockGoPrevious = vi.fn();
const mockGoToStep = vi.fn();

vi.mock("@/hooks/useStepNavigation", () => ({
  useStepNavigation: () => ({
    goPrevious: mockGoPrevious,
    goToStep: mockGoToStep,
  }),
}));

const mockDeploy = vi.fn();

const createDeployState = (overrides = {}) => ({
  status: "idle",
  errorMessage: "",
  deploy: mockDeploy,
  ...overrides,
});

let mockDeployState = createDeployState();

vi.mock("@/hooks/useDeployWorkspace", () => ({
  useDeployWorkspace: () => mockDeployState,
}));

function Hydrate({
  children,
  data,
}: {
  children: React.ReactNode;
  data: TFormData;
}) {
  useHydrateAtoms([[formDataAtom, data]]);

  return <>{children}</>;
}

const defaultData: TFormData = {
  email: "test@example.com",
  plan: "pro",
  features: ["analytics", "api"],
  companyName: "Acme Corp",
};

function TestWrapper({
  children,
  initialData = {},
}: {
  children: React.ReactNode;
  initialData?: Partial<TFormData>;
}) {
  const data = {
    ...defaultData,
    ...initialData,
  };

  return (
    <Provider>
      <Hydrate data={data}>{children}</Hydrate>
    </Provider>
  );
}

describe("Step3Review", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockDeployState = createDeployState();
  });

  describe("Rendering", () => {
    it("renders summary information", () => {
      render(
        <TestWrapper>
          <Step3Review />
        </TestWrapper>,
      );

      expect(screen.getByText(/test@example\.com/i)).toBeInTheDocument();

      expect(screen.getByText(/pro \(29€\/mo\)/i)).toBeInTheDocument();

      expect(screen.getByText(/advanced analytics/i)).toBeInTheDocument();

      expect(screen.getByText(/full api access/i)).toBeInTheDocument();

      expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    });

    it("does not display company when empty", () => {
      render(
        <TestWrapper
          initialData={{
            companyName: "",
          }}
        >
          <Step3Review />
        </TestWrapper>,
      );

      expect(screen.queryByText("Acme Corp")).not.toBeInTheDocument();
    });

    it("shows unknown features ids", () => {
      render(
        <TestWrapper
          initialData={{
            features: ["custom-feature"],
          }}
        >
          <Step3Review />
        </TestWrapper>,
      );

      expect(screen.getByText("custom-feature")).toBeInTheDocument();
    });
  });

  describe("Deployment", () => {
    it("calls deploy with current form data", async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <Step3Review />
        </TestWrapper>,
      );

      await user.click(
        screen.getByRole("button", {
          name: /confirm & deploy/i,
        }),
      );

      expect(mockDeploy).toHaveBeenCalledWith(defaultData);
    });

    it("disables previous button while deploying", () => {
      mockDeployState = createDeployState({
        status: "submitting",
      });

      render(
        <TestWrapper>
          <Step3Review />
        </TestWrapper>,
      );

      expect(screen.getByText(/deploying workspace/i)).toBeInTheDocument();

      expect(
        screen.getByRole("button", {
          name: /previous/i,
        }),
      ).toBeDisabled();
    });

    it("shows error message", () => {
      mockDeployState = createDeployState({
        status: "error",
        errorMessage: "Server connection timeout",
      });

      render(
        <TestWrapper>
          <Step3Review />
        </TestWrapper>,
      );

      expect(screen.getByRole("alert")).toBeInTheDocument();

      expect(screen.getByText(/confirmation failed/i)).toBeInTheDocument();

      expect(
        screen.getByText(/server connection timeout/i),
      ).toBeInTheDocument();
    });

    it("shows success screen and redirects", async () => {
      const user = userEvent.setup();

      mockDeployState = createDeployState({
        status: "success",
      });

      render(
        <TestWrapper>
          <Step3Review />
        </TestWrapper>,
      );

      expect(screen.getByText(/setup complete/i)).toBeInTheDocument();

      await user.click(
        screen.getByRole("button", {
          name: /back to homepage/i,
        }),
      );

      expect(mockPush).toHaveBeenCalledWith("/");
    });
  });

  describe("Navigation", () => {
    it("calls navigation handlers", async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <Step3Review />
        </TestWrapper>,
      );

      await user.click(
        screen.getByRole("button", {
          name: /previous/i,
        }),
      );

      expect(mockGoPrevious).toHaveBeenCalledWith(3);

      await user.click(
        screen.getByRole("button", {
          name: /modify email address/i,
        }),
      );

      expect(mockGoToStep).toHaveBeenCalledWith(1);

      await user.click(
        screen.getByRole("button", {
          name: /modify plan tier/i,
        }),
      );

      expect(mockGoToStep).toHaveBeenCalledWith(2);
    });
  });
});
