"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Same as motion's useReducedMotion, but always `false` on the first render so the
 * server HTML and the first client render match (avoids React hydration error #418).
 */
export function useReduceMotion(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? !!reduce : false;
}
