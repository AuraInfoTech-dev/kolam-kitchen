"use client";

import { useEffect, useState } from "react";

/** Renders the visitor's current year (build year until hydration). */
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
