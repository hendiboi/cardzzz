"use client";
import { motion } from "framer-motion";
import "../app/globals.css";

export default function CardBack({ layoutId }) {
  return (
    <motion.div
      layoutId={layoutId}
      className="card-back card"
   
    >
      Halooo!
    </motion.div>
  );
}
