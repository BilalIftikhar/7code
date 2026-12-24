"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";

// Google Analytics 4. Off unless NEXT_PUBLIC_GA_ID is set, and nothing loads from
// Google until the visitor accepts. The choice is kept in this browser only.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const listeners = new Set<() => void>();
let memory: string | null = null; // used when storage is blocked
const read = () => {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
};
const save = (value: "yes" | "no") => {
  memory = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

function load(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js needs the real arguments object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}

/** Counts the ways a visitor contacts us. Link addresses and messages are never sent. */
function onClick(e: MouseEvent) {
  const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
  const method = href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : null;
  if (method) window.gtag?.("event", `contact_${method}`, { page: location.pathname });
}

export function Analytics() {
  // "pending" on the server, so the banner never appears in the HTML
  const choice = useSyncExternalStore(subscribe, read, () => "pending");

  useEffect(() => {
    if (!GA_ID || choice !== "yes") return;
    load(GA_ID);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  if (!GA_ID || choice !== null) return null;
  return (
    <section
      aria-label="Analytics choice"
      className="fixed inset-x-4 bottom-20 z-50 rounded-xl border border-rule bg-card p-5 text-night shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] md:bottom-6 md:left-6 md:right-auto md:max-w-sm"
    >
      <p className="leading-relaxed">
        Can we count visits with Google Analytics? It helps us see which pages are useful.{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => save("yes")} className="rounded-full border border-night px-5 py-2.5 font-semibold">
          Accept
        </button>
        <button type="button" onClick={() => save("no")} className="rounded-full border border-night px-5 py-2.5 font-semibold">
          Decline
        </button>
      </div>
    </section>
  );
}
