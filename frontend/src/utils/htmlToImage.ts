import { toPng } from "html-to-image";

export async function captureToPng(elementId: string): Promise<string | null> {
  const node = document.getElementById(elementId);
  if (!node) return null;
  return toPng(node, { cacheBust: true, pixelRatio: 2 });
}
