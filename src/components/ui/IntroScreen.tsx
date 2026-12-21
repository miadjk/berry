"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { Steam } from "./Steam";

/**
 * A short welcome card while the page settles: the café's name as plain text,
 * no logo. Skipped for reduced motion and hidden when scripts are off.
 */
export function IntroScreen() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduce) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => setShow(false), 1100);
    return () => clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          data-intro
          aria-hidden
          className="fixed inset-0 z-[60] grid place-items-center bg-cream"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Steam className="w-12 text-oven" />
            <span className="mt-2 font-serif text-4xl">{site.name}</span>
            <span className="mt-2 text-sm text-mocha">Website concept</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
