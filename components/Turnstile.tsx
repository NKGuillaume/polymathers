"use client";

import Script from "next/script";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";

type TurnstileApi = {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export type TurnstileHandle = { reset(): void };

/**
 * Cloudflare Turnstile, rendered once per mount. `onToken` must be stable (a state setter); it gets "" when the token
 * expires or the check errors. Tokens are single-use: call `reset()` after every submit the server rejected.
 */
export function Turnstile({ onToken, ref }: { onToken: (token: string) => void; ref?: Ref<TurnstileHandle> }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | undefined>(undefined);

  useImperativeHandle(ref, () => ({
    reset() {
      onToken("");
      if (id.current) window.turnstile?.reset(id.current);
    },
  }));
  useEffect(
    () => () => {
      if (id.current) window.turnstile?.remove(id.current);
      id.current = undefined;
    },
    [],
  );

  return (
    <>
      <div ref={box} className="min-h-[65px]" />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => {
          if (!box.current || id.current || !window.turnstile) return;
          id.current = window.turnstile.render(box.current, {
            sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
            callback: onToken,
            "expired-callback": () => onToken(""),
            "error-callback": () => onToken(""),
          });
        }}
      />
    </>
  );
}
