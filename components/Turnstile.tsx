"use client";

import Script from "next/script";
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

const LOAD_TIMEOUT_MS = 12000;
const NORMAL_WIDTH = 300;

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

export function Turnstile({ onToken, ref }: { onToken: (token: string) => void; ref?: Ref<TurnstileHandle> }) {
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [loading]);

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
      <div className="relative min-h-[65px] [@media(max-width:319px)]:min-h-[140px]">
        {loading && !failed && <p role="status" className="absolute inset-x-0 top-0 text-small text-text-2">Loading verification…</p>}
        <div ref={box} />
        {failed && (
          <div className="rounded-ui bg-surface-2 px-3 py-2 text-small">
            <p role="status">Verification couldn’t load. Check your connection or allow Cloudflare on this site.</p>
            <button type="button" className="min-h-11 font-semibold underline" onClick={() => window.location.reload()}>Reload page</button>
          </div>
        )}
      </div>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onError={() => setFailed(true)}
        onReady={() => {
          setLoading(false);
          if (!box.current || id.current) return;
          if (!window.turnstile) return setFailed(true);
          try {
            id.current = window.turnstile.render(box.current, {
              sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
              size: box.current.clientWidth < NORMAL_WIDTH ? "compact" : "normal",
              callback: (token: string) => {
                setFailed(false);
                onToken(token);
              },
              "expired-callback": () => onToken(""),
              "error-callback": () => {
                onToken("");
                setFailed(true);
              },
            });
          } catch {
            setFailed(true);
          }
        }}
      />
    </>
  );
}
