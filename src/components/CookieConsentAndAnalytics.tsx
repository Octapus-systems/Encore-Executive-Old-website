"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";

const CONSENT_STORAGE_KEY = "ee_cookie_consent_v1";
const CONSENT_EVENT = "ee-cookie-consent-change";

type ConsentState = "pending" | "accepted" | "rejected";
type SnapshotState = ConsentState | "server";

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CONSENT_EVENT, onChange);
  };
}

function getClientSnapshot(): SnapshotState {
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "accepted" || saved === "rejected") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "pending";
}

function getServerSnapshot(): SnapshotState {
  return "server";
}

export function CookieConsentAndAnalytics() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getClientSnapshot,
    getServerSnapshot
  );

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-9RWE7QSNNF";

  const handleDecision = (value: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {consent === "accepted" && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}

      {consent === "pending" && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-[9998] border-t border-[#2a2a2a] bg-[#121212] px-6 py-4 text-[#d0d0d0] shadow-2xl"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 pr-[75px] md:flex-row md:items-center">
            <div className="ee-font-lora text-[14px] font-normal leading-[24px] text-[#d0d0d0]">
              <p>
                We use cookies to enhance your browsing experience and analyse
                our traffic. By clicking &ldquo;Accept&rdquo;, you consent to
                our use of cookies.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => handleDecision("accepted")}
                aria-label="Accept"
                className="cursor-pointer rounded-[2px] border border-[#c9a34f] bg-[#000000] px-[22px] py-[8px] text-[14px] font-medium leading-[24px] text-[#d0d0d0] transition-opacity hover:opacity-90"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
