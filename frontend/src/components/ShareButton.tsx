"use client";

import { captureToPng } from "@/utils/htmlToImage";

type Props = {
  targetId: string;
  filename: string;
};

export default function ShareButton({ targetId, filename }: Props) {
  async function handleClick() {
    const dataUrl = await captureToPng(targetId);
    if (!dataUrl) return;

    if (navigator.share) {
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], filename, { type: "image/png" });
      try {
        await navigator.share({ files: [file], title: "강아지 미니앱" });
        return;
      } catch {
        // share cancelled — fall through to download
      }
    }
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    link.click();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full rounded-full bg-bubblegum px-4 py-3 font-bold text-white shadow active:scale-95"
    >
      💌 저장 / 공유하기
    </button>
  );
}
