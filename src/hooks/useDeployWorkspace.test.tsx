import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { Provider, useAtomValue } from "jotai";
import { useHydrateAtoms } from "jotai/utils";
import { useDeployWorkspace } from "./useDeployWorkspace";
import { formDataAtom } from "@/lib/store";
import { deployWorkspace } from "@/lib/services/deployService";
import type { TFormData } from "@/types/tunnel";

vi.mock("@/lib/services/deployService");

const initialData: TFormData = {
  email: "test@example.com",
  plan: "pro",
  features: ["api"],
  companyName: "Test Corp",
};

const emptyFormData: TFormData = {
  email: "",
  plan: "basic",
  features: [],
  companyName: "",
};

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

function TestProvider({
  children,
  data = initialData,
}: {
  children: React.ReactNode;
  data?: TFormData;
}) {
  return (
    <Provider>
      <Hydrate data={data}>{children}</Hydrate>
    </Provider>
  );
}

function useDeployWorkspaceWithAtom() {
  const hook = useDeployWorkspace();

  const formData = useAtomValue(formDataAtom);

  return {
    hook,
    formData,
  };
}

describe("useDeployWorkspace", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("starts with idle status", () => {
    const { result } = renderHook(() => useDeployWorkspace(), {
      wrapper: TestProvider,
    });

    expect(result.current.status).toBe("idle");

    expect(result.current.errorMessage).toBe("");
  });

  it("sets submitting status while deployment is running", async () => {
    let resolveDeploy!: () => void;

    vi.mocked(deployWorkspace).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveDeploy = resolve;
        }),
    );

    const { result } = renderHook(() => useDeployWorkspace(), {
      wrapper: TestProvider,
    });

    act(() => {
      result.current.deploy(initialData);
    });

    expect(result.current.status).toBe("submitting");

    await act(async () => {
      resolveDeploy();
    });

    expect(result.current.status).toBe("success");
  });

  it("deploys successfully and resets form data", async () => {
    vi.mocked(deployWorkspace).mockResolvedValue(undefined);

    const { result } = renderHook(() => useDeployWorkspaceWithAtom(), {
      wrapper: TestProvider,
    });

    await act(async () => {
      await result.current.hook.deploy(initialData);
    });

    expect(deployWorkspace).toHaveBeenCalledTimes(1);

    expect(deployWorkspace).toHaveBeenCalledWith(initialData);

    expect(result.current.hook.status).toBe("success");

    expect(result.current.formData).toEqual(emptyFormData);
  });

  it("handles deployment error and keeps form data", async () => {
    const error = new Error("Server connection timeout");

    vi.mocked(deployWorkspace).mockRejectedValue(error);

    const { result } = renderHook(() => useDeployWorkspaceWithAtom(), {
      wrapper: TestProvider,
    });

    await act(async () => {
      await result.current.hook.deploy(initialData);
    });

    expect(result.current.hook.status).toBe("error");

    expect(result.current.hook.errorMessage).toBe("Server connection timeout");

    expect(result.current.formData).toEqual(initialData);
  });
});
