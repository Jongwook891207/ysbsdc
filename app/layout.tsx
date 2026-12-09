import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmartFloatingBar } from "@/components/layout/SmartFloatingBar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const DEFAULT_DESCRIPTION = "부천 오정구 원종동·고강동 연세백세치과의원";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  // 네이버 서치어드바이저 사이트 소유권 확인용 — 페이지별 metadata가 이
  // 필드를 정의하지 않으므로 root layout의 값이 모든 페이지에 그대로
  // 상속되어 <head>에 렌더링된다.
  verification: {
    other: {
      "naver-site-verification": "915f7992dc1e335e6d0c7eecdd5ad6c6e2d9299c",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko">
      {/*
        S-Core Dream has no locally distributable font file (CDN-only
        webfont), so next/font/local isn't applicable here — this keeps
        the same CDN <link> the static HTML used. next/font would only
        become an option if a licensed local font file is obtained later.
      */}
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/fonts-archive/S-CoreDream/S-CoreDream.css"
        />
        {/*
          Font Awesome (icon font) — kept as the CDN <link> the static site
          already used (index.html's Treatment Menu icons). Pure CSS/webfont,
          no JS bundle cost; same reasoning as the font link above.
        */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>
        {/*
          No site-wide Dentist/MedicalBusiness JSON-LD here — per the
          approved architecture, the complete entity is only rendered on
          the homepage (app/page.tsx). Other pages will reference it by
          @id (publisher/worksFor) once they have their own JSON-LD.
        */}
        <ScrollReveal />
        <Header />
        <main>{children}</main>
        <Footer />
        <SmartFloatingBar />
        {/*
          GA4 — NEXT_PUBLIC_GA_ID가 설정된 환경(Vercel production)에서만
          로드된다. 변수가 없으면 아무것도 렌더링하지 않으므로 로컬/프리뷰
          환경에서 데이터가 섞이지 않는다. 페이지뷰(SPA 라우팅 포함)는
          GoogleAnalytics가 자동 수집하고, 전환 이벤트는 TrackedLink가 보낸다.
        */}
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
        {/*
          Vercel Analytics — 프로덕션 번들에서만 이벤트를 전송하고, 로컬
          개발에서는 자동으로 비활성화된다. Vercel 대시보드(프로젝트 →
          Analytics)에서 Enable을 켜야 수집이 시작된다.
        */}
        <Analytics />
      </body>
    </html>
  );
}
