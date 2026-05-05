"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import ShareButton from "@/components/ShareButton";

type Mood = "happy" | "comfort" | "cheer";

type Result = { image_url: string; caption: string; mood: Mood };

export default function HealingCardPage() {
  const [name, setName] = useState("");
  const [mood, setMood] = useState<Mood>("happy");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload(file: File) {
    if (!name) {
      alert("강아지 이름을 먼저 입력해 주세요");
      return;
    }
    setLoading(true);
    const form = new FormData();
    form.append("image", file);
    form.append("dog_name", name);
    form.append("mood", mood);
    const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
    const res = await fetch(`${base}/api/healing-card`, { method: "POST", body: form });
    setResult(await res.json());
    setLoading(false);
  }

  return (
    <main className="px-5 py-8">
      <h1 className="text-2xl font-bold">💌 힐링 카드</h1>
      <p className="mt-1 text-sm text-gray-500">사진 위에 응원 한 줄을 더해드려요</p>

      <div className="mt-6 space-y-3">
        <input
          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2"
          placeholder="강아지 이름"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex gap-2">
          {(["happy", "comfort", "cheer"] as Mood[]).map((m) => (
            <button
              key={m}
              onClick={() => setMood(m)}
              className={`flex-1 rounded-full px-3 py-2 text-sm ${
                mood === m ? "bg-bubblegum text-white" : "bg-white"
              }`}
            >
              {moodLabel(m)}
            </button>
          ))}
        </div>
        <ImageUploader onSelect={handleUpload} disabled={loading} />
      </div>

      {loading && <p className="mt-4 text-center">반짝이 입히는 중... ✨</p>}

      {result && (
        <section id="healing-card" className="mt-6 overflow-hidden rounded-3xl shadow-md">
          <img src={result.image_url} alt={result.caption} className="w-full" />
        </section>
      )}

      {result && (
        <div className="mt-5">
          <ShareButton targetId="healing-card" filename="healing-card.png" />
        </div>
      )}
    </main>
  );
}

function moodLabel(m: Mood) {
  return m === "happy" ? "행복" : m === "comfort" ? "위로" : "응원";
}
