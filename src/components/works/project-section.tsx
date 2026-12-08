
import copy from "@/data/copy/components-works-project-section.json";
import { PageHeading } from "@/components/ui/page-heading";
import Link from "next/link";
import { projects, type PersonalProject } from "@/config/projects";
import type { WorkProject } from "@/types/works";

type ProjectFact = WorkProject["facts"][number];

/** 技術スタックのカテゴリ */
type TechnologyCategory = WorkProject["technologies"][number];

/** 個別の技術情報 */
type TechnologyItem = TechnologyCategory["items"][number];

/** 外部リンク */
type ProjectLink = WorkProject["links"][number];

export function ProjectSection() {
  return <div className="divide-y divide-violet-100 border-y border-violet-100">
    {projects.map(project => <article key={project.id} className="py-5">
      <Link href={`/projects/${project.slug}`} className="group block rounded-md focus-visible:outline focus-visible:outline-violet-500">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-slate-800 group-hover:text-violet-700">{project.title}</h2>
          <span className="text-xs text-violet-700">{project.status}</span>
        </div>
        <p className="mt-1 text-xs text-slate-500">{project.subtitle}</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">{project.summary ?? project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">{project.tags?.map(tag => <span key={tag} className="rounded bg-violet-50 px-2 py-1 text-xs text-violet-700">{tag}</span>)}</div>
        <p className="mt-3 text-sm font-medium text-violet-700">{copy.text001} <span aria-hidden="true">→</span></p>
      </Link>
    </article>)}
    {projects.length === 0 && <p className="py-5 text-sm text-slate-600">{copy.text002}</p>}
  </div>;
}

export function ProjectDetail({ project }: { project: PersonalProject }) {
  return (
          <div key={project.id} className="rounded-xl border border-violet-100 bg-white p-3">
            <article
              className="space-y-2"
              aria-labelledby={`${project.id}-title`}
            >
              {/* =========================================
               * プロジェクト概要
               * ========================================= */}
              <header className="space-y-2">
                {/* 開発・公開ステータス */}
                <span
                  className="
                    inline-block rounded-full
                    border border-violet-400/30
                    bg-violet-600/10 px-3 py-1
                    text-xs text-violet-700
                  "
                >
                  {project.status}
                </span>

                {/* プロジェクト名 */}
                <PageHeading id={`${project.id}-title`} title={project.title} description={project.subtitle} />

                {/* プロジェクトの詳細説明 */}
                <p className="leading-6 text-slate-800">
                  {project.description}
                </p>

                {/* 担当範囲・開発体制・本番環境など */}
                <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.facts.map((fact: ProjectFact) => (
                    <div
                      key={fact.label}
                      className="
                        rounded-lg border border-violet-100
                        bg-white/50 p-3
                      "
                    >
                      <dt className="text-xs text-slate-600">
                        {fact.label}
                      </dt>

                      <dd className="mt-2 text-sm font-medium text-slate-800">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </header>

              {/* =========================================
               * システム構成
               * ========================================= */}
              {(project.systemFlow?.length || project.systemDescription) ? (<details className="border-t border-violet-100 pt-3"><summary className="cursor-pointer font-semibold text-violet-700">{copy.text003}</summary><div className="mt-3 space-y-3">

                {/* ブラウザからバックエンドまでの通信経路 */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-violet-700">
                  {project.systemFlow?.map(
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
                            rounded-md border border-violet-400
                            bg-violet-50/40 px-3 py-2
                          "
                        >
                          {name}
                        </span>
                      </div>
                    )
                  )}
                </div>

                {/* 外部サービスとの連携構成 */}
                <p className="text-sm leading-6 text-slate-600">
                  {project.systemDescription}
                </p>
              </div></details>) : null}

              {/* =========================================
               * 技術スタック
               * ========================================= */}
              <details className="border-t border-violet-100 pt-3">
                <summary className="cursor-pointer font-semibold text-violet-700">{copy.text004}</summary>
                <div className="mt-2 space-y-2">
                  {project.technologies.map((category: TechnologyCategory) => (
                    <details key={category.title} open className="border-b border-violet-100 pb-2">
                      <summary className="cursor-pointer py-1 text-sm font-semibold text-violet-700">{category.title}</summary>
                      <table className="w-full table-fixed text-left text-sm">
                        <thead className="text-violet-700">
                          <tr><th scope="col" className="w-2/5 py-1 pr-3 font-medium">{copy.text005}</th><th scope="col" className="py-1 font-medium">{copy.text006}</th></tr>
                        </thead>
                        <tbody className="divide-y divide-violet-100">
                          {category.items.map((item: TechnologyItem) => (
                            <tr key={item.name}>
                              <th scope="row" className="break-words py-1.5 pr-3 align-top font-medium text-slate-800">{item.name}</th>
                              <td className="break-words py-1.5 align-top text-slate-600">{item.detail}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </details>
                  ))}
                </div>
              </details>

              {/* =========================================
               * 主な実装機能
               * 設計・実装で工夫した点
               * ========================================= */}
              {project.features.length > 0 && (
                <details className="border-t border-violet-100 pt-3">
                  <summary className="cursor-pointer font-semibold text-violet-700">
                    {copy.text007}
                  </summary>
                  <table className="mt-3 w-full table-fixed border-collapse text-left text-sm">
                    <thead className="bg-violet-50 text-violet-700">
                      <tr>
                        <th scope="col" className="w-[36%] px-2 py-2 font-semibold sm:w-[30%]">{copy.text008}</th>
                        <th scope="col" className="px-2 py-2 font-semibold">{copy.text009}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-violet-100">
                      {project.features.map((item) => (
                        <tr key={item.title} className="align-top">
                          <th scope="row" className="break-words px-2 py-2 font-medium text-slate-800">{item.title}</th>
                          <td className="break-words px-2 py-2 leading-6 text-slate-600">{item.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </details>
              )}

              {project.decisions.length > 0 && (
                <section className="border-t border-violet-100 pt-3">
                  <h4 className="font-semibold text-violet-700">
                    {copy.text010}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    {project.decisions.map((item) => item.description).join(" ")}
                  </p>
                </section>
              )}

              {/* =========================================
               * 関連リンク
               * ========================================= */}
              <footer className="flex flex-wrap gap-3 border-t border-violet-100 pt-3">
                {project.links.map((link: ProjectLink) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      rounded-lg border border-violet-400
                      px-4 py-2 text-sm font-medium text-violet-700
                      transition-colors hover:bg-violet-50
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-violet-400
                    "
                  >
                    {link.label}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </footer>
            </article>
          </div>
  );
}
