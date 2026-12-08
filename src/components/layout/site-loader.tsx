"use client";
import copy from "@/data/copy/components-layout-site-loader.json";


import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";

// ========================================
// ローディング設定
// ========================================

/** ローディング演出の表示時間（ミリ秒） */
const LOADING_DURATION = 1500;

/** フェードアウト時間（ミリ秒） */
const FADE_DURATION = 500;

// ========================================
// ローディングコンポーネント
// ========================================

/**
 * サイトアクセス時に表示する
 * ブランドローディング画面。
 */
export function SiteLoader() {
  const [progress, setProgress] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // ========================================
  // ローディング進捗制御
  // ========================================

  useEffect(() => {
    // アニメーション軽減設定を取得
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion ? 100 : LOADING_DURATION;
    const fadeDuration = reducedMotion ? 0 : FADE_DURATION;

    const startTime = performance.now();

    let animationFrameId = 0;
    let timeoutId: number | undefined;

    // 元のスクロール設定を保持
    const originalOverflow = document.body.style.overflow;

    // ローディング中のスクロールを停止
    document.body.style.overflow = "hidden";

    /**
     * 経過時間に応じて進捗率を更新する。
     */
    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;

      const nextProgress = Math.min(
        Math.floor((elapsed / duration) * 100),
        100
      );

      setProgress(nextProgress);

      if (nextProgress < 100) {
        animationFrameId =
          requestAnimationFrame(updateProgress);

        return;
      }

      // フェードアウト開始
      setIsLeaving(true);

      timeoutId = window.setTimeout(() => {
        setIsVisible(false);

        // スクロール設定を復元
        document.body.style.overflow = originalOverflow;
      }, fadeDuration);
    };

    animationFrameId =
      requestAnimationFrame(updateProgress);

    // コンポーネント破棄時の後処理
    return () => {
      cancelAnimationFrame(animationFrameId);

      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }

      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // ローディング終了後は描画しない
  if (!isVisible) {
    return null;
  }

  // ========================================
  // ローディング画面
  // ========================================

  return (
    <div
      role="status"
      aria-label={copy.text001}
      className={`
        fixed inset-0 z-[9999]
        flex items-center justify-center
        overflow-hidden bg-[#fffcff]
        transition-opacity duration-500
        motion-reduce:transition-none
        ${
          isLeaving
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }
      `}
    >
      {/* ========================================
          背景エフェクト
          ======================================== */}

      {/* グリッドパターン */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(rgba(167,139,250,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(167,139,250,0.035)_1px,transparent_1px)]
          bg-[size:48px_48px]
          [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]
        "
      />

      {/* 背景発光 */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          h-96 w-96 rounded-full
          bg-violet-600/10 blur-[120px]
        "
      />

      {/* ========================================
          メインコンテンツ
          ======================================== */}

      <div className="relative w-full max-w-md px-8 text-center">

        {/* ブランドロゴ */}
        <div className="site-loader-brand">
          <BrandLogo
            size="lg"
            direction="vertical"
            showIcon
            showTagline
          />
        </div>

        {/* ========================================
            プログレスバー
            ======================================== */}

        <div className="mx-auto mt-12 w-full max-w-[240px]">

          {/* プログレスバー背景 */}
          <div
            aria-hidden="true"
            className="
              h-[2px] w-full
              overflow-hidden rounded-full
              bg-violet-100
            "
          >
            {/* プログレスバー本体 */}
            <div
              className="
                h-full rounded-full
                bg-gradient-to-r
                from-violet-600 via-violet-600 to-violet-600
                shadow-[0_0_12px_rgba(167,139,250,0.8)]
              "
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          {/* ローディングステータス */}
          <div
            aria-hidden="true"
            className="
              mt-4 flex items-center justify-between
              font-mono text-[10px]
              tracking-widest text-slate-600
            "
          >
            <span>
              {progress === 100
                ? "READY"
                : "INITIALIZING..."}
            </span>

            <span className="text-violet-700">
              {progress}%
            </span>
          </div>

        </div>

      </div>

      {/* ========================================
          下部テキスト
          ======================================== */}

      <div className="absolute bottom-10 left-0 w-full text-center">
        <p
          className="
            font-mono text-[10px]
            tracking-[0.25em] text-slate-600
          "
        >
          {copy.text002}
        </p>
      </div>

    </div>
  );
}
