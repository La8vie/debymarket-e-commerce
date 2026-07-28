"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function getSessionId(): string {
  let sid = sessionStorage.getItem("debymarket:session");
  if (!sid) {
    sid = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem("debymarket:session", sid);
  }
  return sid;
}

export function trackEvent(
  type: string,
  name: string,
  properties: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type,
      name,
      path,
      properties,
      sessionId: getSessionId(),
      referrer: document.referrer,
    }),
  }).catch(() => {});
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const tracked = useRef(new Set<string>());

  useEffect(() => {
    const key = `${pathname}:${Date.now()}`;
    if (tracked.current.has(pathname)) return;
    tracked.current.add(pathname);

    trackEvent("page_view", `View ${pathname}`, { path: pathname });
  }, [pathname]);

  return null;
}
