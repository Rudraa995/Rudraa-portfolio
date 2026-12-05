"use client";

import { Toaster } from "sonner";

/** Fixed dark toast surface for the single charcoal theme. */
export function ToasterProvider() {
  return (
    <Toaster
      theme="dark"
      position="bottom-right"
      closeButton
      toastOptions={{
        style: {
          background: "var(--card)",
          border: "1px solid var(--border)",
          color: "var(--foreground)",
        },
      }}
    />
  );
}
