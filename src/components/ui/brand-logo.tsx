import { Code2 } from "lucide-react";
import { site } from "@/config/site";

// ========================================
// 型定義
// ========================================

type BrandLogoProps = {
  size?: "sm" | "md" | "lg";
  direction?: "horizontal" | "vertical";
  showIcon?: boolean;
  showTagline?: boolean;
  className?: string;
};

// ========================================
// サイズ設定
// ========================================

const sizeConfig = {
  sm: {
    icon: 20,
    text: "text-lg",
    gap: "gap-2",
  },
  md: {
    icon: 28,
    text: "text-2xl",
    gap: "gap-3",
  },
  lg: {
    icon: 64,
    text: "text-3xl sm:text-5xl",
    gap: "gap-5",
  },
} as const;

// ========================================
// ブランドロゴコンポーネント
// ========================================

/**
 * サイト全体で共通利用するブランドロゴ。
 *
 * ヘッダー、フッター、ローディング画面などで
 * サイズや表示方向を切り替えて使用する。
 */
export function BrandLogo({
  size = "md",
  direction = "horizontal",
  showIcon = true,
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const config = sizeConfig[size];

  return (
    <div
      className={`
        inline-flex flex-col items-center
        ${className}
      `}
    >
      {/* ブランドロゴ本体 */}
      <div
        className={`
          inline-flex items-center justify-center
          ${config.gap}
          ${
            direction === "vertical"
              ? "flex-col"
              : "flex-row"
          }
        `}
      >
        {/* ブランドアイコン */}
        {showIcon && (
          <Code2
            size={config.icon}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0 rounded-xl bg-violet-100 p-1 text-violet-700"
          />
        )}

        {/* ブランド名 */}
        <span
          className={`
            whitespace-nowrap font-bold
            tracking-tight text-[#44344f]
            ${config.text}
          `}
        >
          {site.brandName}

          <span className="text-violet-700">
            {site.brandSuffix}
          </span>
        </span>
      </div>

      {/* キャッチコピー */}
      {showTagline && (
        <span
          className="
            mt-3 text-center font-mono
            text-[10px] tracking-[0.15em]
            text-slate-600 sm:text-xs
          "
        >
          {site.tagline}
        </span>
      )}
    </div>
  );
}
