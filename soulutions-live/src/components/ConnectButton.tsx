import type { ReactNode } from "react";
import type { FlowId } from "@/lib/connect-flow";

/**
 * Opens the connect pop-up (any element with data-connect). Without JavaScript
 * it stays a plain link to the contact page.
 */
export function ConnectButton({ flow, className = "d2-btn", children }: { flow?: FlowId; className?: string; children: ReactNode }) {
  return (
    <a href="/contact" data-connect={flow ?? ""} className={className}>
      {children}
    </a>
  );
}
