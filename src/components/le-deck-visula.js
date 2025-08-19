"use client";
import { motion } from "framer-motion";
import CardBack from "./le-card-back.js";
import "../app/globals.css";

export default function DeckVisual({ count }) {
  const visible = Math.min(count, 4);
  return (
    <div style={styles.box}>
      {Array.from({ length: visible }).map((_, i) => {
        const isTop = i === visible - 1;
        return (
          <motion.div
            key={i}
            style={{ position: "absolute", inset: 0 }}
            initial={{ y: 0, rotate: 0, opacity: 0 }}
            animate={{ y: -i * 2, rotate: (i % 6 ? -1 : 1) * i, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            {isTop ? (
              <CardBack layoutId="top-card" />
            ) : (
              <div className="card-back card">Halooo!</div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

const styles = {
  box: {
    position: "relative",
    width: 160,
    height: 224,
    margin: "0 auto",
    borderRadius: 12,
  },
};
