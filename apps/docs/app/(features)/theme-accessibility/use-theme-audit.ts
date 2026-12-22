"use client";

import { startTransition, useDeferredValue, useEffect, useRef, useState } from "react";
import { anatomyPairs } from "./anatomy-pairs";
import { CONTRACT_AUDIT_PAIRS, type ThemeAuditResult } from "./audit-contract";
import { auditTheme, auditThemeInSlices } from "./audit-theme";

type ThemeAudit = { results: ThemeAuditResult[]; measuringParts: boolean };

/** The theme's own pairs are measured at once; the thousands of parts harvested from the pages follow slice by slice. */
export function useThemeAudit(): ThemeAudit {
  const [audit, setAudit] = useState<ThemeAudit>({ results: [], measuringParts: true });
  const partsAudit = useRef<ReturnType<typeof auditThemeInSlices> | null>(null);
  const [requestedSlice, requestSlice] = useState(0);
  // React grants a deferred value after every page change in progress, so leaving the page never waits for the measurements.
  const grantedSlice = useDeferredValue(requestedSlice);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      setAudit({ results: auditTheme(document.documentElement, CONTRACT_AUDIT_PAIRS), measuringParts: true });
      partsAudit.current = auditThemeInSlices(anatomyPairs);
      requestSlice((current) => current + 1);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      partsAudit.current?.return([]);
      partsAudit.current = null;
    };
    const restart = () => {
      stop();
      frame = requestAnimationFrame(measure);
    };
    restart();
    const observer = new MutationObserver(restart);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-skin", "style"] });
    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (grantedSlice === 0 || !partsAudit.current) return;
    const slice = partsAudit.current.next();
    if (!slice.done) {
      requestSlice((current) => current + 1);
      return;
    }
    partsAudit.current = null;
    startTransition(() => setAudit(({ results }) => ({ results: [...results, ...slice.value], measuringParts: false })));
  }, [grantedSlice]);

  return audit;
}
