"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

// ========================================
// 型定義
// ========================================

type HeaderShellProps = {
  children: ReactNode;
};

// ========================================
// スクロール設定
// ========================================

/** 背景色を切り替えるスクロール位置（px） */
const SCROLL_THRESHOLD = 20;

// ========================================
// ヘッダー表示制御
// ========================================

/**
 * ヘッダーの固定表示とスクロール時の
 * 背景エフェクトを制御する。
 */
export function HeaderShell({
  children,
}: HeaderShellProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    /**
     * スクロール位置に応じて表示状態を更新する。
     */
    const handleScroll = () => {
      setIsScrolled(
        window.scrollY > SCROLL_THRESHOLD
      );
    };

    // 初期スクロール位置を取得
    handleScroll();

    // スクロールイベントを登録
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    // コンポーネント破棄時にイベントを解除
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-50 w-full
        border-b
        transition-all duration-300 ease-in-out
        motion-reduce:transition-none
        ${
          isScrolled
            ? "border-violet-100/30 bg-white/85 backdrop-blur-md shadow-lg shadow-violet-200/2"
            : "border-violet-100 bg-white"
        }
      `}
    >
      {children}
    </header>
  );
}
