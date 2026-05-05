"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import ShareButton from "@/components/ShareButton";

type Result = {
  nose_shape: string;
  nose_color: string;
  nostril_balance: string;
  surrounding_fur: string;
  fortune: string;
  grade: "상" | "중" | "하";
};

export default function PhysiognomyPage() {
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload(file: File) {
    setLoading(true);
    const form = new FormData();
    form.append("image", file);
    const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
    const res = await fetch(`${base}/api/physiognomy`, {
      method: "POST",
      body: form,
    });
    setResult(await res.json());
    setLoading(false);
  }

  return (
    <main className="px-5 py-8">
      <h1 className="text-2xl font-bold">👃 AI 코 관상</h1>
      <p className="mt-1 text-sm text-gray-500">강아지 얼굴 사진을 올려주세요</p>

      <div className="mt-6">
        <ImageUploader onSelect={handleUpload} disabled={loading} />
      </div>

      {loading && <p className="mt-4 text-center">코 관찰 중... 🔍</p>}

      {result && (
        <section className="mt-6 rounded-3xl bg-white p-5 shadow-md">
          <div className="text-center text-5xl font-bold text-bubblegum">
            {result.grade}
          </div>
          <p className="mt-3 text-center">{result.fortune}</p>
          <dl className="mt-5 space-y-2 text-sm">
            <Row k="코 모양" v={result.nose_shape} />
            <Row k="코 색상" v={result.nose_color} />
            <Row k="콧구멍 균형" v={result.nostril_balance} />
            <Row k="주변 털" v={result.surrounding_fur} />
          </dl>
          <div className="mt-5">
            <ShareButton targetId="result-card" filename="nose-fortune.png" />
          </div>
        </section>
      )}
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-gray-500">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
