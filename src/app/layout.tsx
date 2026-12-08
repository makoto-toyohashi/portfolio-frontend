import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SiteLoader } from "@/components/layout/site-loader";

import { site } from "@/config/site";

import "./globals.css";

// ========================================
// メタデータ設定
// ========================================

/**
 * ブラウザのタブタイトルや
 * 検索エンジン向けの基本情報を設定する。
 */
export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

// ========================================
// 型定義
// ========================================

type RootLayoutProps = {
  children: ReactNode;
};

// ========================================
// ルートレイアウト
// ========================================

/**
 * サイト全体で共通となるレイアウト。
 *
 * ・初回アクセス時のローディング画面
 * ・共通ヘッダー
 * ・各ページのメインコンテンツ
 * ・共通フッター
 */
export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="ja">
      <body className="flex min-h-screen flex-col">

        {/* ========================================
            初回アクセス時のローディング画面
            ======================================== */}

        <SiteLoader />

        {/* ========================================
            共通ヘッダー
            ======================================== */}

        <Header />

        {/* ========================================
            メインコンテンツ
            ======================================== */}

        <main
          id="main"
          className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-8 sm:py-8"
        >
          {children}
        </main>

        {/* ========================================
            共通フッター
            ======================================== */}

        <Footer />

      </body>
    </html>
  );
}
