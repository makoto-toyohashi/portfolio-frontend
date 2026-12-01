
/**
 * サイト全体の共通設定。
 *
 * ブランド情報、メタデータ、ナビゲーションを
 * 一元管理する。
 */
export const site = {
  // ========================================
  // ブランド情報
  // ========================================

  name: "TOYOHASHI.io",

  brandName: "TOYOHASHI",

  brandSuffix: ".io",

  tagline: "DESIGN. DEVELOP. INNOVATE.",

  description: "Software Engineer / Full Stack Developer Portfolio",

  // ========================================
  // 外部リンク
  // ========================================

  url: "https://toyohashi-portfolio.duckdns.org",

  github: "https://github.com/makoto-toyohashi",

  // ========================================
  // グローバルナビゲーション
  // ========================================

  navigation: [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/about",
      label: "About",
    },
    {
      href: "/works",
      label: "Works",
    },
    {
      href: "/skills",
      label: "Skills",
    },
    {
      href: "/blog",
      label: "Blog",
    },
    {
      href: "/assistant",
      label: "AI Assistant",
    },
    {
      href: "/contact",
      label: "Contact",
    },
  ],
} as const;
