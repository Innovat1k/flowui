import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "jotai";
import { Step1Offer } from "./Step1Offer";

const mockGoNext = vi.fn();
vi.mock("@/hooks/useStepNavigation", () => ({
  useStepNavigation: () => ({
    goNext: mockGoNext,
  }),
}));

vi.mock("@/hooks/useReducedMotion", () => ({
  useReducedMotion: () => ({
    getSnapshot: vi.fn(),
  }),
}));

describe("Step1Offer Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders elements correctly", () => {
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      expect(screen.getByText(/begin your journey/i)).toBeInTheDocument();
      expect(
        screen.getByText(/enter your professional email/i),
      ).toBeInTheDocument();
      expect(screen.getByText(/begin your journey/i)).toBeInTheDocument();
      expect(
        screen.getByText(/enter your professional email/i),
      ).toBeInTheDocument();
      expect(screen.getByLabelText(/professional email/i)).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /continue/i }),
      ).toBeInTheDocument();
    });

    it("does have autofocus on the email input", () => {
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      expect(screen.getByLabelText(/professional email/i)).toHaveFocus();
    });
  });

  describe("Validation", () => {
    it("disables submit button when email is empty", () => {
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      expect(screen.getByRole("button", { name: /continue/i })).toBeDisabled();
    });

    it("disables submit button when email is invalid", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);
      const button = screen.getByRole("button", { name: /continue/i });

      await user.type(input, "invalid-email");

      expect(button).toBeDisabled();
      expect(screen.getByRole("alert")).toHaveTextContent(
        /invalid email address/i,
      );
    });

    it("enables submit button when email is valid", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);
      const button = screen.getByRole("button", { name: /continue/i });

      await user.type(input, "test@example.com");

      expect(button).toBeEnabled();
    });

    it("shows validation error for invalid email format", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);

      await user.type(input, "not-an-email");

      const error = screen.getByRole("alert");
      expect(error).toBeInTheDocument();
      expect(error).toHaveTextContent(/invalid email address/i);
    });

    it("clears validation error when email becomes valid", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);

      await user.type(input, "invalid");
      expect(screen.getByRole("alert")).toBeInTheDocument();

      await user.clear(input);
      await user.type(input, "valid@example.com");

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("Form Submission", () => {
    it("calls goNext(1) when form is submitted with valid data", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);
      const button = screen.getByRole("button", { name: /continue/i });

      await user.type(input, "test@example.com");
      await user.click(button);

      expect(mockGoNext).toHaveBeenCalledWith(1);
    });

    it("does not call goNext when form is submitted with invalid data", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);
      const button = screen.getByRole("button", { name: /continue/i });

      await user.type(input, "invalid-email");

      expect(button).toBeDisabled();
      expect(mockGoNext).not.toHaveBeenCalled();
    });

    it("submits form when pressing Enter in the email input", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);

      await user.type(input, "test@example.com");
      await user.keyboard("{Enter}");

      expect(mockGoNext).toHaveBeenCalledWith(1);
    });
  });

  describe("Accessibility", () => {
    it("does have proper label association for email input", () => {
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);
      expect(input).toHaveAttribute("type", "email");
      expect(input).toHaveAttribute("id");
    });

    it("does have aria-invalid attribute when email is invalid", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);

      await user.type(input, "invalid");

      expect(input).toHaveAttribute("aria-invalid", "true");
    });

    it("does have aria-describedby pointing to error message when invalid", async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);

      await user.type(input, "invalid");

      expect(input).toHaveAttribute("aria-describedby");
      const errorId = input.getAttribute("aria-describedby");
      expect(document.getElementById(errorId || "")).toBeInTheDocument();
    });

    it('does have role="alert" on error message', async () => {
      const user = userEvent.setup();
      render(
        <Provider>
          <Step1Offer />
        </Provider>,
      );

      const input = screen.getByLabelText(/professional email/i);

      await user.type(input, "invalid");

      const error = screen.getByRole("alert");
      expect(error).toBeInTheDocument();
    });
  });
});
