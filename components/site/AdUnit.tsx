"use client";

import { useEffect, useRef } from "react";

type AdUnitProps = {
  slot?: string;
  format?: string;
  className?: string;
  label?: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdUnit({
  slot,
  format = "auto",
  className,
  label = "Advertisement",
}: AdUnitProps) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const pushed = useRef(false);

  useEffect(() => {
    if (!publisherId || !slot || pushed.current) {
      return;
    }

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      // Ad blockers or missing script should not break the page.
    }
  }, [publisherId, slot]);

  if (!publisherId || !slot) {
    return (
      <div
        className={className}
        aria-hidden="true"
        data-ad-placeholder="true"
      />
    );
  }

  return (
    <div className={className}>
      <p className="mb-2 text-center text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={publisherId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
