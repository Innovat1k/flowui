import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider, useAtomValue } from "jotai";
import { Step2Personalization } from "./Step2Personalization";
import { formDataAtom } from "@/lib/store";

const mockGoNext = vi.fn();
const mockGoPrevious = vi.fn();
vi.mock("@/hooks/useStepNavigation", () => ({
  useStepNavigation: () => ({
    goNext: mockGoNext,
    goPrevious: mockGoPrevious,
  }),
}));

vi.mock("@/hooks/useReducedMotion", () => ({
  useReducedMotion: () => ({
    getSnapshot: vi.fn(),
  }),
}));

function FormDataChecker() {
  const formData = useAtomValue(formDataAtom);
  return <div data-testid="form-data">{JSON.stringify(formData)}</div>;
}

describe("Step2Personalization Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders the personalization step correctly", () => {
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      // Header
      expect(screen.getByText(/personalize your offer/i)).toBeInTheDocument();
      expect(screen.getByText(/choose the ideal plan/i)).toBeInTheDocument();

      // Plans
      expect(screen.getByRole("radio", { name: /basic/i })).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: /pro/i })).toBeInTheDocument();
      expect(
        screen.getByRole("radio", { name: /enterprise/i }),
      ).toBeInTheDocument();

      // Features
      expect(screen.getByLabelText(/advanced analytics/i)).toBeInTheDocument();
      expect(
        screen.getByLabelText(/24\/7 priority support/i),
      ).toBeInTheDocument();
      expect(screen.getByLabelText(/full api access/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/sso authentication/i)).toBeInTheDocument();

      // Optional field
      expect(screen.getByLabelText(/company name/i)).toBeInTheDocument();

      // Navigation
      expect(
        screen.getByRole("button", { name: /previous/i }),
      ).toBeInTheDocument();

      expect(
        screen.getByRole("button", { name: /continue/i }),
      ).toBeInTheDocument();
    });
  });

  describe("Validation", () => {
    it("enables submit button only when the form is valid", async () => {
      const user = userEvent.setup();

      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      const button = screen.getByRole("button", { name: /continue/i });

      expect(button).toBeDisabled();

      await user.click(screen.getByRole("radio", { name: /pro/i }));
      expect(button).toBeDisabled();

      await user.click(screen.getByLabelText(/advanced analytics/i));
      expect(button).toBeEnabled();
    });

    it("shows validation error when trying to submit without plan", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      await user.click(screen.getByLabelText(/company name/i));
      await user.keyboard("{Enter}");

      expect(mockGoNext).not.toHaveBeenCalled();
    });
  });

  describe("Plan Selection", () => {
    it("allows changing the selected plan", async () => {
      const user = userEvent.setup();

      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      const pro = screen.getByRole("radio", { name: /pro/i });
      const enterprise = screen.getByRole("radio", { name: /enterprise/i });

      await user.click(pro);
      expect(pro).toHaveAttribute("aria-checked", "true");

      await user.click(enterprise);

      expect(enterprise).toHaveAttribute("aria-checked", "true");
      expect(pro).toHaveAttribute("aria-checked", "false");
    });
  });

  describe("Feature Selection", () => {
    it("allows selecting multiple features", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      const analyticsCheckbox = screen.getByLabelText(/advanced analytics/i);
      const apiCheckbox = screen.getByLabelText(/full api access/i);

      await user.click(analyticsCheckbox);
      await user.click(apiCheckbox);

      expect(analyticsCheckbox).toBeChecked();
      expect(apiCheckbox).toBeChecked();
    });

    it("allows deselecting a feature", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      const analyticsCheckbox = screen.getByLabelText(/advanced analytics/i);

      await user.click(analyticsCheckbox);
      expect(analyticsCheckbox).toBeChecked();

      await user.click(analyticsCheckbox);
      expect(analyticsCheckbox).not.toBeChecked();
    });
  });

  describe("Form Submission", () => {
    it("calls goNext(2) and update formData when form is submitted", async () => {
      const user = userEvent.setup();

      render(
        <Provider>
          <Step2Personalization />
          <FormDataChecker />
        </Provider>,
      );

      await user.click(screen.getByRole("radio", { name: /pro/i }));
      await user.click(screen.getByLabelText(/advanced analytics/i));
      await user.type(screen.getByLabelText(/company name/i), "Acme Corp");
      await user.click(screen.getByRole("button", { name: /continue/i }));

      expect(mockGoNext).toHaveBeenCalledWith(2);

      await waitFor(() => {
        const formDataElement = screen.getByTestId("form-data");
        const formData = JSON.parse(formDataElement.textContent || "{}");

        expect(formData.plan).toBe("pro");
        expect(formData.features).toContain("analytics");
        expect(formData.companyName).toBe("Acme Corp");
      });
    });
  });

  describe("Navigation", () => {
    it("calls goPrevious(2) when clicking Previous button", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      await user.click(screen.getByRole("button", { name: /previous/i }));

      expect(mockGoPrevious).toHaveBeenCalledWith(2);
    });
  });

  describe("Accessibility", () => {
    it("does have proper radiogroup role for plan selection", () => {
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      const radiogroup = screen.getByRole("radiogroup");
      expect(radiogroup).toBeInTheDocument();
      expect(radiogroup).toHaveAttribute("aria-label", "Plan selection layout");
    });

    it("does have aria-checked attribute on radio buttons", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step2Personalization />
        </Provider>,
      );

      const proButton = screen.getByRole("radio", { name: /pro/i });

      expect(proButton).toHaveAttribute("aria-checked", "false");

      await user.click(proButton);

      expect(proButton).toHaveAttribute("aria-checked", "true");
    });
  });
});
