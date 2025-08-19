"use client";
import SlotReel from "./slot-reel.js";

const SUITS = ["♠","♥","♦","♣"];
const RANKS = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

export default function SlotHeading({ rank, suit, className }) {
  const suitColor = suit === "♥" || suit === "♦" ? "#d21f3c" : "#111";

  return (
    <h1 className={className} style={{ display: "flex", alignItems: "baseline" }}>
      <SlotReel items={RANKS} value={rank} spins={1} duration={0.55} direction="up" />
      <span style={{ width: "0.25em" }} />
      <SlotReel
        items={SUITS}
        value={suit}
        spins={3}
        duration={1.1}
        direction="down"
        color={suitColor}
        spring={{ stiffness: 260, damping: 16, overshootEm: 0.22 }}
      />
    </h1>
  );
}
