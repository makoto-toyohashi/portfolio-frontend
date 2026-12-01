
import Link from "next/link";

import { site } from "@/config/site";

import { AuthNavigation } from "@/components/auth/auth-navigation";
import { BrandLogo } from "@/components/ui/brand-logo";
import { HeaderShell } from "@/components/layout/header-shell";

// ========================================
// 共通ヘッダーコンポーネント
// ========================================

/**
 * サイト全体で共通となるヘッダー。
 *
 * ・ブランドロゴ
 * ・グローバルナビゲーション
 * ・Auth0による認証ナビゲーション
 * ・スクロール時の固定表示
 * ・背景の透過エフェクト
 */
export function Header() {
  return (
    <HeaderShell>
      <div
        className="
          mx-auto flex max-w-7xl flex-wrap
          items-center justify-between
          gap-5 px-6 py-5
        "
      >

        {/* ========================================
            ブランドロゴ
            ======================================== */}

        <Link
          href="/"
          aria-label={`${site.name} ホーム`}
          className="
            inline-flex items-center
            transition-opacity duration-300
            hover:opacity-80
          "
        >
          <BrandLogo
            size="sm"
            direction="horizontal"
            showIcon
          />
        </Link>

        {/* ========================================
            グローバルナビゲーション
            ======================================== */}

        <nav
          aria-label="グローバルナビゲーション"
          className="flex flex-wrap items-center gap-6"
        >

          {/* 各ページへのリンク */}
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="
                text-sm text-slate-300
                transition-colors duration-300
                hover:text-sky-400
              "
            >
              {item.label}
            </Link>
          ))}

          {/* ========================================
              認証ナビゲーション
              ======================================== */}

          <div className="border-l border-slate-700 pl-6">
            <AuthNavigation />
          </div>

        </nav>

      </div>
    </HeaderShell>
  );
}
