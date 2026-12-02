"use client";

import type { ReactNode } from "react";

export default function PersonalBooking({ href, className, children }: {
  href: string; className?: string; children: ReactNode;
}) {
  function countClick() {
    void fetch("/api/site-event/", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
      headers: { "X-Site-Event": "personal_booking_click" },
    }).catch(() => {});
  }

  return <a href={href} className={className} rel="noreferrer" referrerPolicy="no-referrer"
    data-personal-booking="" onClick={countClick}>{children}</a>;
}
