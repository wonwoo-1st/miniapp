import Link from "next/link";

const APPS = [
  {
    href: "/physiognomy",
    emoji: "👃",
    title: "AI 코 관상",
    desc: "오늘의 운세를 봐줄게",
    color: "bg-bubblegum",
  },
  {
    href: "/profile",
    emoji: "📒",
    title: "다꾸 프로필",
    desc: "우리집 강아지 다이어리",
    color: "bg-mint",
  },
  {
    href: "/healing-card",
    emoji: "💌",
    title: "힐링 카드",
    desc: "오늘도 사랑한다, 너에게",
    color: "bg-lavender",
  },
  {
    href: "/mini-me",
    emoji: "✨",
    title: "미니미 사진관",
    desc: "요정들이 와글와글",
    color: "bg-bubblegum/70",
  },
] as const;

export default function HomePage() {
  return (
    <main className="px-5 py-8">
      <h1 className="text-3xl font-bold text-center">🐶 강아지 미니앱</h1>
      <p className="mt-2 text-center text-sm text-gray-500">
        4가지 미니앱으로 우리 강아지를 더 사랑하기
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-4">
        {APPS.map((app) => (
          <li key={app.href}>
            <Link
              href={app.href}
              className={`${app.color} block rounded-3xl p-5 shadow-md transition active:scale-95`}
            >
              <div className="text-4xl">{app.emoji}</div>
              <div className="mt-3 text-lg font-bold">{app.title}</div>
              <div className="text-xs text-gray-700">{app.desc}</div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
