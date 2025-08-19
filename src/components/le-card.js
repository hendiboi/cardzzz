"use client";
import { motion } from "framer-motion";
import { isRed } from "../app/book-shelf/le-deck.js"; 
import "../app/globals.css";
export default function Card({ suit, rank, layoutId }) {
  const color = isRed(suit) ? "#d21f3c" : "#111";
  return (
    <motion.div
      layoutId={layoutId}
      className="card"
      style={{ color }}
      initial={{ opacity: 0, y: 50, rotate: -10, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      exit={{ opacity: 0, y: -50, rotate: 10, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
        whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
    >
      <div className="corner tl">
        <div style={{ fontWeight: 700 }}>{rank}</div>
        <div>{suit}</div>
      </div>
      <div style={{ fontSize: 56, opacity: 0.9 }}>{suit}</div>
      <div className="corner br">
        <div style={{ fontWeight: 700 }}>{rank}</div>
        <div>{suit}</div>
      </div>
    </motion.div>
  );
}

