import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useStepNavigation } from "./useStepNavigation";

// Mock next/navigation
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe("useStepNavigation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("goToStep", () => {
    it("navigates to step 1 when valid", () => {
      const { result } = renderHook(() => useStepNavigation());

      act(() => {
        result.current.goToStep(1);
      });

      expect(mockPush).toHaveBeenCalledWith("/tunnel/1");
    });

    it("navigates to step 2 when valid", () => {
      const { result } = renderHook(() => useStepNavigation());

      act(() => {
        result.current.goToStep(2);
      });

      expect(mockPush).toHaveBeenCalledWith("/tunnel/2");
    });

    it("navigates to step 3 when valid", () => {
      const { result } = renderHook(() => useStepNavigation());

      act(() => {
        result.current.goToStep(3);
      });

      expect(mockPush).toHaveBeenCalledWith("/tunnel/3");
    });

    it("does not navigate when step is less than 1", () => {
      const { result } = renderHook(() => useStepNavigation());

      act(() => {
        result.current.goToStep(0);
      });

      expect(mockPush).not.toHaveBeenCalled();
    });

    it("does not navigate when step is greater than 3", () => {
      const { result } = renderHook(() => useStepNavigation());

      act(() => {
        result.current.goToStep(4);
      });

      expect(mockPush).not.toHaveBeenCalled();
    });

    it("does not navigate when step is negative", () => {
      const { result } = renderHook(() => useStepNavigation());

      act(() => {
        result.current.goToStep(-1);
      });

      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  it("calls goNext with correct value", () => {
    const { result } = renderHook(() => useStepNavigation());

    act(() => {
      result.current.goNext(1);
    });

    expect(mockPush).toHaveBeenCalledWith("/tunnel/2");
  });

  it("calls goPrevious with correct value", () => {
    const { result } = renderHook(() => useStepNavigation());

    act(() => {
      result.current.goPrevious(2);
    });

    expect(mockPush).toHaveBeenCalledWith("/tunnel/1");
  });
});
