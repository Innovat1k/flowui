import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { createStore, Provider, useAtom } from "jotai";
import { currentStepAtom, formDataAtom, canProceedAtom } from "./store";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider>{children}</Provider>
);

describe("Tunnel Store Logic", () => {
  it("initializes at step 1 with empty form data", () => {
    const { result } = renderHook(() => useAtom(currentStepAtom), { wrapper });
    expect(result.current[0]).toBe(1);
  });

  it("should return false for canProceedAtom when email is invalid on step 1", () => {
    const { result: formDataResult } = renderHook(() => useAtom(formDataAtom), {
      wrapper,
    });
    const { result: canProceedResult } = renderHook(
      () => useAtom(canProceedAtom),
      { wrapper },
    );

    act(() => {
      formDataResult.current[1]({
        ...formDataResult.current[0],
        email: "invalid-email",
      });
    });

    expect(canProceedResult.current[0]).toBe(false);
  });

it("returns true for canProceedAtom when email is valid on step 1", () => {
  const store = createStore();

  store.set(formDataAtom, {
    email: "test@example.com",
    plan: "basic",
    features: [],
    companyName: "",
  });

  expect(store.get(canProceedAtom)).toBe(true);
});
});
