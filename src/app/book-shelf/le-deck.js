export const SUITS = ["♠","♥","♦","♣"];
export const RANKS = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

export function buildDeck() {
  const deck = [];
  for (const s of SUITS) for (const r of RANKS) deck.push({ id: r + s, suit: s, rank: r });
  return deck;
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function insertRandom(arr, item) {
  const a = arr.slice();
  const idx = Math.floor(Math.random() * (a.length + 1));
  a.splice(idx, 0, item);
  return a;
}

export function isRed(suit) {
  return suit === "♥" || suit === "♦";
}
