"use client";

import { useState } from "react";

type Sticker = { id: string; emoji: string; x: number; y: number };

const PALETTE = ["💖", "🐾", "🦴", "⭐", "☁️", "🎀"];

export default function StickerDeco() {
  const [stickers, setStickers] = useState<Sticker[]>([
    { id: "1", emoji: "💖", x: 8, y: 6 },
    { id: "2", emoji: "🎀", x: 80, y: 4 },
    { id: "3", emoji: "🐾", x: 78, y: 78 },
  ]);

  function add(emoji: string) {
    setStickers((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        emoji,
        x: Math.round(Math.random() * 80) + 5,
        y: Math.round(Math.random() * 80) + 5,
      },
    ]);
  }

  return (
    <>
      <div className="pointer-events-none absolute inset-0">
        {stickers.map((s) => (
          <span
            key={s.id}
            className="absolute text-2xl"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            {s.emoji}
          </span>
        ))}
      </div>
      <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-white px-3 py-1 shadow">
        {PALETTE.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => add(emoji)}
            className="text-lg active:scale-90"
          >
            {emoji}
          </button>
        ))}
      </div>
    </>
  );
}
