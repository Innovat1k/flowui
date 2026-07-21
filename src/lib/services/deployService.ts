import type { TFormData } from "@/types/tunnel";

// Simulates async workspace deployment with 90% success rate
// eslint-disable-next-line
export async function deployWorkspace(_data: TFormData): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.1) {
        resolve();
      } else {
        reject(new Error("Server connection timeout"));
      }
    }, 1500);
  });
}
