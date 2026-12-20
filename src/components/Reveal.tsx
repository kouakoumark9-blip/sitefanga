"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import * as m from "framer-motion/m";

/**
 * Apparition douce au défilement.
 * - LazyMotion + domAnimation : bundle Framer Motion réduit.
 * - MotionConfig reducedMotion="user" : respecte `prefers-reduced-motion`
 *   (plus aucun déplacement, seule l'opacité est conservée).
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          className={className}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay, ease: "easeOut" }}
        >
          {children}
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
