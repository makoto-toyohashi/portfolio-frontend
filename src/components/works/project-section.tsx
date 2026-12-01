
import { Panel } from "@/components/ui/panel";
import { works } from "@/config/works";
import type { WorkProject } from "@/types/works";

/* =========================================================
 * 型定義
 * ========================================================= */

/** プロジェクトの基本情報 */
type ProjectFact = WorkProject["facts"][number];

/** 技術スタックのカテゴリ */
type TechnologyCategory = WorkProject["technologies"][number];

/** 個別の技術情報 */
type TechnologyItem = TechnologyCategory["items"][number];

/** 実装機能 */
type ProjectFeature = WorkProject["features"][number];

/** 設計・実装上の工夫 */
type ProjectDecision = WorkProject["decisions"][number];

/** 外部リンク */
type ProjectLink = WorkProject["links"][number];

/** 実装機能・設計判断の表示セクション */
type ProjectDetailSection = {
  title: string;
  items: readonly (ProjectFeature | ProjectDecision)[];
};

/* =========================================================
 * 定数定義
 * ========================================================= */

/**
 * システムの基本的な通信経路。
 *
 * ブラウザからNginxを経由してNext.jsへ接続し、
 * Next.jsのサーバー側からSpring BootのAPIを呼び出す。
 */
const SYSTEM_FLOW: readonly string[] = [
  "Browser",
  "Nginx / HTTPS",
  "Next.js",
  "Spring Boot",
];

/* =========================================================
 * 制作実績コンポーネント
 * ========================================================= */

/**
 * 制作実績の一覧を表示するコンポーネント。
 *
 * プロジェクトの概要、技術スタック、実装機能、
 * 設計上の工夫、今後の拡張予定などを表示する。
 *
 * クライアント側の状態管理が不要なため、
 * サーバーコンポーネントとして実装する。
 */
export function ProjectSection() {
  // 制作実績データの型を明示する
  const projects: readonly WorkProject[] = works;

  return (
    <section
      aria-labelledby="projects-heading"
      className="space-y-5"
    >
      {/* 制作実績セクションの見出し */}
      <div>
        <h2
          id="projects-heading"
          className="text-2xl font-bold text-slate-100"
        >
          制作実績
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          設計・実装・インフラ・運用までの取り組みを紹介します。
        </p>
      </div>

      {/* 登録されている制作実績を順番に表示する */}
      {projects.map((project: WorkProject) => {
        /**
         * 実装機能と設計上の工夫を共通の形式に変換する。
         * 同じレイアウトで表示することで重複実装を防止する。
         */
        const detailSections: ProjectDetailSection[] = [
          {
            title: "主な実装機能",
            items: project.features,
          },
          {
            title: "設計・実装で工夫した点",
            items: project.decisions,
          },
        ];

        return (
          <Panel key={project.id}>
            <article
              className="space-y-8"
              aria-labelledby={`${project.id}-title`}
            >
              {/* =========================================
               * プロジェクト概要
               * ========================================= */}
              <header className="space-y-4">
                {/* 開発・公開ステータス */}
                <span
                  className="
                    inline-block rounded-full
                    border border-sky-500/30
                    bg-sky-500/10 px-3 py-1
                    text-xs text-sky-300
                  "
                >
                  {project.status}
                </span>

                {/* プロジェクト名 */}
                <h3
                  id={`${project.id}-title`}
                  className="text-3xl font-bold text-slate-100"
                >
                  {project.title}
                </h3>

                {/* プロジェクトのキャッチコピー */}
                <p className="font-medium text-sky-300">
                  {project.subtitle}
                </p>

                {/* プロジェクトの詳細説明 */}
                <p className="leading-8 text-slate-300">
                  {project.description}
                </p>

                {/* 担当範囲・開発体制・本番環境など */}
                <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.facts.map((fact: ProjectFact) => (
                    <div
                      key={fact.label}
                      className="
                        rounded-lg border border-slate-700
                        bg-slate-900/50 p-4
                      "
                    >
                      <dt className="text-xs text-slate-400">
                        {fact.label}
                      </dt>

                      <dd className="mt-2 text-sm font-medium text-slate-100">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </header>

              {/* =========================================
               * システム構成
               * ========================================= */}
              <section className="space-y-3 border-t border-slate-700 pt-6">
                <h4 className="text-lg font-semibold text-slate-100">
                  システム構成
                </h4>

                {/* ブラウザからバックエンドまでの通信経路 */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-sky-200">
                  {SYSTEM_FLOW.map(
                    (name: string, index: number) => (
                      <div
                        key={name}
                        className="flex items-center gap-2"
                      >
                        {/* 最初の要素以外に接続矢印を表示 */}
                        {index > 0 && (
                          <span aria-hidden="true">→</span>
                        )}

                        <span
                          className="
                            rounded-md border border-sky-900
                            bg-sky-950/40 px-3 py-2
                          "
                        >
                          {name}
                        </span>
                      </div>
                    )
                  )}
                </div>

                {/* 外部サービスとの連携構成 */}
                <p className="text-sm leading-7 text-slate-400">
                  Next.js → Auth0 ／ Spring Boot → GitHub API・Gemini API。
                  GitHub Actions → AWS STS → SSM → EC2。
                  CloudWatchで運用状況を監視します。
                </p>
              </section>

              {/* =========================================
               * 技術スタック
               * ========================================= */}
              <section className="space-y-4 border-t border-slate-700 pt-6">
                <h4 className="text-lg font-semibold text-slate-100">
                  技術スタック
                </h4>

                {/* 技術をカテゴリ単位で表示する */}
                <div className="grid gap-4 lg:grid-cols-2">
                  {project.technologies.map(
                    (category: TechnologyCategory) => (
                      <div
                        key={category.title}
                        className="rounded-xl border border-slate-700 p-4"
                      >
                        {/* 技術カテゴリ名 */}
                        <h5 className="mb-3 font-semibold text-sky-300">
                          {category.title}
                        </h5>

                        {/* 技術名と利用目的 */}
                        <dl className="divide-y divide-slate-800">
                          {category.items.map(
                            (item: TechnologyItem) => (
                              <div
                                key={item.name}
                                className="py-3"
                              >
                                <dt className="text-sm font-semibold text-slate-100">
                                  {item.name}
                                </dt>

                                <dd className="mt-1 text-sm leading-6 text-slate-400">
                                  {item.detail}
                                </dd>
                              </div>
                            )
                          )}
                        </dl>
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* =========================================
               * 主な実装機能
               * 設計・実装で工夫した点
               * ========================================= */}
              {detailSections.map(
                (section: ProjectDetailSection) => (
                  <section
                    key={section.title}
                    className="space-y-4 border-t border-slate-700 pt-6"
                  >
                    {/* セクション名 */}
                    <h4 className="text-lg font-semibold text-slate-100">
                      {section.title}
                    </h4>

                    {/* 実装内容・設計判断の詳細 */}
                    <div className="grid gap-4 md:grid-cols-2">
                      {section.items.map(
                        (item: ProjectFeature | ProjectDecision) => (
                          <div
                            key={item.title}
                            className="
                              rounded-lg border border-slate-700
                              bg-slate-900/30 p-4
                            "
                          >
                            <h5 className="font-medium text-slate-100">
                              {item.title}
                            </h5>

                            <p className="mt-2 text-sm leading-7 text-slate-300">
                              {item.description}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </section>
                )
              )}

              {/* =========================================
               * 関連リンク
               * ========================================= */}
              <footer className="flex flex-wrap gap-3 border-t border-slate-700 pt-6">
                {project.links.map((link: ProjectLink) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      rounded-lg border border-sky-700
                      px-4 py-2 text-sm font-medium text-sky-300
                      transition-colors hover:bg-sky-950
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-sky-400
                    "
                  >
                    {link.label}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </footer>
            </article>
          </Panel>
        );
      })}
    </section>
  );
}
