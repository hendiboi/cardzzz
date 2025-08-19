"use client";
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

/**
 * SlotReel with spring landing
 * items: string[]
 * value: string
 * spins: number of full rotations
 * duration: time to spin before spring landing (s)
 * direction: "up" | "down"
 * spring: { stiffness, damping, mass, bounce, overshootEm }
 */
export default function SlotReel({
  items,
  value,
  spins = 1,
  duration = 0.6,
  direction = "up",
  className,
  style,
  color,
  spring = { stiffness: 220, damping: 20, mass: 1, bounce: 0, overshootEm: 0.18 },
}) {
  const controls = useAnimation();

  const block = items.length;
  const blocksRendered = 5;
  const repeated = Array(blocksRendered).fill(items).flat();
  const middleStart = Math.floor(blocksRendered / 2) * block;

  const targetIndex = Math.max(0, items.indexOf(value));
  const itemH = 1.1; // em per item
  const landIdx = middleStart + targetIndex;

  const normalize = (idx) => {
    const total = repeated.length;
    return ((idx % total) + total) % total;
  };

  const baseYEm = -(landIdx) * itemH;

  useEffect(() => {
    const dir = direction === "down" ? -1 : 1;
    const rawSpinIdx = landIdx + dir * (spins * block);
    const spinIdx = normalize(rawSpinIdx);

    const spinYEm = -spinIdx * itemH;
    const landYEm = baseYEm;
    const overshootEm = (spring?.overshootEm ?? 0.18) * dir; // small push past target

    (async () => {
      // Phase 1: spin toward target block
      await controls.start({
        y: `${spinYEm}em`,
        transition: { duration, ease: "easeInOut" },
      });
      // Phase 2: overshoot a touch past target
      await controls.start({
        y: `${landYEm + overshootEm}em`,
        transition: { duration: 0.18, ease: "easeOut" },
      });
      // Phase 3: spring settle to exact slot
      await controls.start({
        y: `${landYEm}em`,
        transition: {
          type: "spring",
          stiffness: spring.stiffness ?? 220,
          damping: spring.damping ?? 20,
          mass: spring.mass ?? 1,
          bounce: spring.bounce ?? 0,
        },
      });
    })();
  }, [controls, landIdx, spins, duration, direction, block]); // eslint-disable-line

  return (
    <div
      className={className}
      style={{
        display: "inline-block",
        height: `${itemH}em`,
        overflow: "hidden",
        lineHeight: 1,
        ...style,
        color,
      }}
      aria-live="polite"
    >
      <motion.div animate={controls} initial={{ y: `${baseYEm}em` }}>
        {repeated.map((it, i) => (
          <div
            key={i}
            style={{
              height: `${itemH}em`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {it}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
