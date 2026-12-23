"use client";

import { useEffect, useState } from "react";

// The year the site was built (set in next.config.mjs), corrected in the browser
// if a new year has started since. Reading the clock while rendering would stop
// Next.js from prerendering the page.
const BUILD_YEAR = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) || 2026;

export default function CopyrightYear() {
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => {
    const now = new Date().getFullYear();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only correction after a build-time default
    if (now !== BUILD_YEAR) setYear(now);
  }, []);
  return year;
}
