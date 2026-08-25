import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import { profile } from "@/content";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

/* 본문 한글/영문은 Pretendard(로컬 서브셋)가 담당한다.
   코드·지표 표기에만 모노스페이스를 쓴다. */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  openGraph: {
    type: "profile",
    locale: "ko_KR",
    siteName: `${profile.name} 포트폴리오`,
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    url: profile.siteUrl,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111214" },
  ],
};

/* 첫 페인트 전에 테마를 확정해서 흰 화면이 번쩍이는 현상을 막는다.
   저장된 값이 없으면 OS 설정을 따른다. */
const themeInit = `
try {
  var stored = localStorage.getItem("theme");
  var dark = stored ? stored === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (dark) document.documentElement.classList.add("dark");
} catch (_) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
        >
          본문으로 건너뛰기
        </a>

        <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-wide items-center justify-between px-6">
            <Link href="/" className="flex h-11 items-center font-semibold tracking-tight hover:text-accent">
              {profile.name}
            </Link>
            <nav className="flex items-center gap-4 text-sm sm:gap-6">
              <Link href="/#projects" className="flex h-11 items-center text-fg-muted hover:text-fg">
                프로젝트
              </Link>
              <Link href="/#experience" className="flex h-11 items-center text-fg-muted hover:text-fg">
                경력
              </Link>
              <Link href="/#contact" className="flex h-11 items-center text-fg-muted hover:text-fg">
                연락처
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        <main id="main" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-border">
          <div className="mx-auto max-w-wide px-6 py-10 text-sm text-fg-subtle">
            © {new Date().getFullYear()} {profile.name}
          </div>
        </footer>
      </body>
    </html>
  );
}
