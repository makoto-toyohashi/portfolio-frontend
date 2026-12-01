
import Link from "next/link";

import { site } from "@/config/site";
import { BrandLogo } from "@/components/ui/brand-logo";

// ========================================
// 共通フッターコンポーネント
// ========================================

/**
 * サイト全体で共通となるフッター。
 *
 * ・ブランドロゴ
 * ・キャッチコピー
 * ・コピーライト
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center">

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
            キャッチコピー
            ======================================== */}

        <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400 sm:text-xs">
          {site.tagline}
        </p>

        {/* ========================================
            装飾ライン
            ======================================== */}

        <div
          aria-hidden="true"
          className="h-px w-12 bg-slate-700"
        />

        {/* ========================================
            コピーライト
            ======================================== */}

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {site.name}.
          {" "}All rights reserved.
        </p>

      </div>
    </footer>
  );
}
