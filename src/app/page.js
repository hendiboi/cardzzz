"use client";

import { useMemo, useState } from "react";
import Card from "../components/le-card.js";
import { buildDeck, shuffle, insertRandom } from "./book-shelf/le-deck.js";
import { AnimatePresence, motion } from "framer-motion";
import DeckVisual from "../components/le-deck-visula.js";
import AnimatedHeading from "../components/animated-heading.js";
import SlotHeading from "../components/slot-machine-text/slot-heading.js";
import "./globals.css";

export default function Page() {
  const fresh = useMemo(() => shuffle(buildDeck()), []);
  const [deck, setDeck] = useState(fresh);
  const [current, setCurrent] = useState(null);

  function draw() {
    let pile = deck.slice();
    if (current) pile = insertRandom(pile, current);
    if (pile.length === 0) {
      const rebuilt = shuffle(buildDeck());
      setDeck(rebuilt.slice(1));
      setCurrent(rebuilt[0]);
      return;
    }
    const next = pile[0];
    setDeck(pile.slice(1));
    setCurrent(next);
  }

  function reset() {
    setDeck(shuffle(buildDeck()));
    setCurrent(null);
  }

  return (
    <main className="page">
  {current ? (
    <SlotHeading className="openening-header" rank={current.rank} suit={current.suit} />
  ) : (
    <h1 className="openening-header">No card drawn yet</h1>
  )}
      <div className="wrap">
        <div className="controls">
          <button className="primary" onClick={draw}>Draw</button>
          <button className="secondary" onClick={reset}>Reset</button>
        </div>

        <div style={rowStyles}>
          {/* Deck area (left) */}
          <DeckVisual count={deck.length + (current ? 0 : 0)} />

          {/* Drawn card area (right) */}
          <div style={{ minHeight: 224, display: "grid", placeItems: "center" }}>
            <AnimatePresence mode="wait">
              {current ? (
                <Card
                  key={current.id}
                  suit={current.suit}
                  rank={current.rank}
                  layoutId="top-card"
                />
              ) : (
                <motion.div key="empty" className="stat"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  No card drawn yet
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="stat">
          Cards in deck: {deck.length}{current ? " + 1 shown" : ""}
        </div>
      </div>
    </main>
  );
}

const rowStyles = {
  display: "grid",

  gridTemplateColumns: "200px 1fr",
  gap: 16,
  alignItems: "center",
  justifyItems: "center",
};