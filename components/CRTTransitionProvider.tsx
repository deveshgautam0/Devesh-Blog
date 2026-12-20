"use client";

import { createContext, useContext, useState, useCallback, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

type TransitionState =
  | "idle"
  | "powering-off"
  | "screen-line"
  | "line-contracting"
  | "black"
  | "powering-on"
  | "settling";

interface CRTTransitionContextType {
  state: TransitionState;
  navigate: (href: string) => Promise<void>;
}

const CRTTransitionContext = createContext<CRTTransitionContextType | undefined>(undefined);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function CRTTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<TransitionState>("idle");
  const isTransitioning = useRef(false);

  const navigate = useCallback(
    async (href: string) => {
      if (isTransitioning.current) return;
      if (href === pathname) return;

      // Ignore external links, mailto, tel, etc.
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        if (url.protocol !== "http:" && url.protocol !== "https:") return;
      } catch {
        // Relative path - fine
      }

      isTransitioning.current = true;

      try {
        // Power down: flash
        setState("powering-off");
        await sleep(80);

        // Vertical collapse to thin line
        setState("screen-line");
        await sleep(200);

        // Line contracts to center
        setState("line-contracting");
        await sleep(100);

        // Black interval - change route here
        setState("black");
        await router.push(href);

        // Remaining black interval
        await sleep(60);

        // Power on: line expands then screen expands
        setState("powering-on");
        await sleep(180);

        // Settle with brief flicker
        setState("settling");
        await sleep(80);

        setState("idle");
      } catch (err) {
        // Safety: never leave the screen black
        setState("idle");
      }

      isTransitioning.current = false;
    },
    [pathname, router]
  );

  return (
    <CRTTransitionContext.Provider value={{ state, navigate }}>
      {children}
    </CRTTransitionContext.Provider>
  );
}

export function useCRTTransition() {
  const context = useContext(CRTTransitionContext);
  if (!context) {
    throw new Error("useCRTTransition must be used within CRTTransitionProvider");
  }
  return context;
}

export type { TransitionState };
