"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import StickerDeco from "@/components/StickerDeco";
import ShareButton from "@/components/ShareButton";

type ProfileForm = {
  name: string;
  birthday: string;
  weight_kg: string;
  personality: string;
  favorites: string;
};

export default function ProfilePage() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [form, setForm] = useState<ProfileForm>({
    name: "",
    birthday: "",
    weight_kg: "",
    personality: "",
    favorites: "",
  });

  function update<K extends keyof ProfileForm>(k: K, v: ProfileForm[K]) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function handlePhoto(file: File) {
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <main className="px-5 py-8">
      <h1 className="text-2xl font-bold">📒 다꾸 프로필</h1>
      <p className="mt-1 text-sm text-gray-500">우리집 강아지 다이어리 페이지</p>

      <div className="mt-6 space-y-3">
        <ImageUploader onSelect={handlePhoto} />
        <Field label="이름" value={form.name} onChange={(v) => update("name", v)} />
        <Field label="생일" value={form.birthday} onChange={(v) => update("birthday", v)} type="date" />
        <Field label="몸무게(kg)" value={form.weight_kg} onChange={(v) => update("weight_kg", v)} type="number" />
        <Field label="성격 (쉼표로 구분)" value={form.personality} onChange={(v) => update("personality", v)} />
        <Field label="좋아하는 것 (쉼표로 구분)" value={form.favorites} onChange={(v) => update("favorites", v)} />
      </div>

      <section id="diary-card" className="relative mt-8 rounded-3xl bg-white p-5 shadow-md">
        <StickerDeco />
        <div className="relative mx-auto w-44 -rotate-2 rounded-md bg-white p-2 shadow">
          {photo ? (
            <img src={photo} alt="강아지" className="aspect-square w-full rounded object-cover" />
          ) : (
            <div className="flex aspect-square w-full items-center justify-center rounded bg-gray-100 text-xs text-gray-400">
              사진을 올려주세요
            </div>
          )}
          <p className="mt-2 text-center text-sm">{form.name || "우리집 강아지"} ♡</p>
        </div>
        <ul className="mt-5 space-y-1 text-sm">
          <li>🎂 생일: {form.birthday || "-"}</li>
          <li>⚖️ 몸무게: {form.weight_kg ? `${form.weight_kg}kg` : "-"}</li>
          <li>💗 성격: {form.personality || "-"}</li>
          <li>🍖 좋아하는 것: {form.favorites || "-"}</li>
        </ul>
      </section>

      <div className="mt-5">
        <ShareButton targetId="diary-card" filename="dog-profile.png" />
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="text-gray-600">{label}</span>
      <input
        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
      />
    </label>
  );
}
