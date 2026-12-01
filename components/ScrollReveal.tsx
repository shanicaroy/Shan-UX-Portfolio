"use client";

import { useEffect } from "react";
import { startReveal } from "@/lib/reveal";

/** Runs the scroll reveal on every page (see lib/reveal.ts). */
export default function ScrollReveal() {
  useEffect(() => startReveal(), []);
  return null;
}
