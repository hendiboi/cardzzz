"use client";
import { useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence, animate, useMotionValue, useTransform } from "framer-motion";

const isNumericRank = (r) => /^\d+$/.test(r); // "2".."10"

export default function AnimatedHeading({ rank, suit, className }) {
  // Animate numeric ranks (2..10). Non-numeric (A, J, Q, K) cross-fade.
  const prevNumeric = useRef(null);
  const numMV = useMotionValue(0);
  const numText = useTransform(numMV, (v) => Math.round(v).toString());

  const targetIsNumeric = isNumericRank(rank);
  const targetNumber = useMemo(() => (targetIsNumeric ? parseInt(rank, 10) : null), [rank, targetIsNumeric]);

  useEffect(() => {
    if (!targetIsNumeric) return;
    const from = prevNumeric.current ?? targetNumber;
    prevNumeric.current = targetNumber;
    const controls = animate(numMV, targetNumber, { duration: 0.5, ease: "easeOut" });
    return () => controls.stop();
  }, [targetIsNumeric, targetNumber, numMV]);

  const suitColor = suit === "♥" || suit === "♦" ? "#d21f3c" : "#111";

  return (
    <h1 className={className}>
      <span style={{ display: "inline-flex", minWidth: "1.2ch" }}>
        {targetIsNumeric ? (
          <motion.span aria-label={`rank ${targetNumber}`} style={{ display: "inline-block" }}>
            {numText}
          </motion.span>
        ) : (
          <AnimatePresence mode="wait">
            <motion.span
              key={rank}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              aria-label={`rank ${rank}`}
              style={{ display: "inline-block" }}
            >
              {rank}
            </motion.span>
          </AnimatePresence>
        )}
      </span>

      <span style={{ display: "inline-flex", width: "0.4ch" }} />

      <AnimatePresence mode="wait">
        <motion.span
          key={suit}
          initial={{ opacity: 0, y: 8, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -8, rotate: 5 }}
          transition={{ duration: 0.25 }}
          aria-label={`suit ${suit}`}
          style={{ color: suitColor, display: "inline-block" }}
        >
          {suit}
        </motion.span>
      </AnimatePresence>
    </h1>
  );
}
