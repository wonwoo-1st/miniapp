"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import ShareButton from "@/components/ShareButton";

export default function MiniMePage() {
  const [count, setCount] = useState(3);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload(file: File) {
    setLoading(true);
    const form = new FormData();
    form.append("image", file);
    form.append("count", String(count));
    const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
    const res = await fetch(`${base}/api/mini-me`, { method: "POST", body: form });
    const data = await res.json();
    setImageUrl(data.image_url);
    setLoading(false);
  }

  return (
    <main className="px-5 py-8">
      <h1 className="text-2xl font-bold">✨ 미니미 사진관</h1>
      <p className="mt-1 text-sm text-gray-500">요정 친구들이 우르르 등장</p>

      <div className="mt-6 space-y-3">
        <label className="block text-sm">
          <span className="text-gray-600">요정 수: {count}</span>
          <input
            type="range"
            min={1}
            max={6}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
        <ImageUploader onSelect={handleUpload} disabled={loading} />
      </div>

      {loading && <p className="mt-4 text-center">요정 소환 중... ✨</p>}

      {imageUrl && (
        <section id="mini-me-card" className="mt-6 overflow-hidden rounded-3xl shadow-md">
          <img src={imageUrl} alt="미니미 합성 결과" className="w-full" />
        </section>
      )}

      {imageUrl && (
        <div className="mt-5">
          <ShareButton targetId="mini-me-card" filename="mini-me.png" />
        </div>
      )}
    </main>
  );
}
