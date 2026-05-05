import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🐶 강아지 미니앱",
  description: "AI 코 관상, 다꾸 프로필, 힐링 카드, 미니미 사진관",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FFB7C5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-diary mx-auto min-h-screen max-w-md bg-cream">
        {children}
      </body>
    </html>
  );
}
