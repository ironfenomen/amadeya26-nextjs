"use client";

import { useEffect } from "react";

type MetricEvent = "doctor_phone_click" | "doctor_medflex_click" | "doctor_reviews_source_click";
type MetricWindow = Window & { ym?: (id: number, method: string, event: MetricEvent) => void };

export default function ProfileAnalytics() {
  useEffect(() => {
    function track(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      let goal: MetricEvent;
      if (link.protocol === "tel:") goal = "doctor_phone_click";
      else if (link.hostname === "booking.medflex.ru") goal = "doctor_medflex_click";
      else if (link.hostname === "prodoctorov.ru" && link.closest("#otzyvy")) goal = "doctor_reviews_source_click";
      else return;
      (window as MetricWindow).ym?.(91506218, "reachGoal", goal);
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);
  return null;
}
