"use client";

import React from "react";
import { useKiraMascot } from "@/components/mascot/KiraMascotProvider";

/**
 * Legacy export kept for import stability in app/page.tsx.
 * The floating corner box has been replaced by Kira-Chan living directly
 * around the site's AeroWindows and her status popover in the Taskbar tray.
 */
export function LabMascotWindow() {
  const { state, activeOnPage } = useKiraMascot();

  if (!activeOnPage) return null;

  return (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      Kira-Chan : {state.activityLabel} sur {state.windowLabel}.
    </div>
  );
}
