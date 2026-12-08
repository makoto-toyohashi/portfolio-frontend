
import copy from "@/data/copy/app-projects-page.json";
import { Suspense } from "react";
import { ContributionSection } from "@/components/github/contribution-section";
import { DashboardSection } from "@/components/github/dashboard-section";
import { PageHeading } from "@/components/ui/page-heading";
import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/config/projects";

export const metadata: Metadata = { title: copy.text001 };
const PAGE_SIZE = 6;
const href = (page: number) => page === 1 ? "/projects" : `/projects?page=${page}`;

type Props = { searchParams: Promise<{ page?: string | string[] }> };

export default async function Page({ searchParams }: Props) {
  const { page: raw } = await searchParams;
  const requested = typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : 1;
  const total = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const page = Math.min(total, Math.max(1, requested));
  const items = projects.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <div className="space-y-6">
      <PageHeading title={copy.text001} description={copy.text002} />
      <section aria-label={copy.text003} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(project => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="group block overflow-hidden rounded-2xl border border-violet-100 bg-white p-2 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-violet-500 motion-reduce:transform-none motion-reduce:transition-none">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-violet-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.thumbnail || "/images/projects/placeholder.svg"} alt={copy.text004} width={800} height={600} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="flex items-center justify-between gap-2 px-2 py-3">
              <h2 className="text-sm font-medium text-slate-800">{project.title}</h2>
              <span aria-hidden="true" className="rounded-full bg-violet-50 px-2 py-1 text-violet-700">↗</span>
            </div>
          </Link>
        ))}
      </section>
      {items.length === 0 && <p className="text-sm text-slate-600">{copy.text005}</p>}
      {total > 1 && <nav aria-label={copy.text006} className="flex flex-wrap items-center justify-center gap-2 py-4 text-sm">
        {page > 1 ? <Link className="rounded-lg border border-violet-100 px-3 py-2" href={href(page - 1)}>{copy.text007}</Link> : <span className="px-3 py-2 text-slate-400" aria-disabled="true">{copy.text007}</span>}
        {Array.from({ length: total }, (_, i) => i + 1).map(n => <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined} className={`rounded-lg border px-3 py-2 ${n === page ? "border-violet-400 bg-violet-100 text-violet-800" : "border-violet-100 bg-white text-slate-700"}`}>{n}</Link>)}
        {page < total ? <Link className="rounded-lg border border-violet-100 px-3 py-2" href={href(page + 1)}>{copy.text008}</Link> : <span className="px-3 py-2 text-slate-400" aria-disabled="true">{copy.text008}</span>}
      </nav>}
      <section aria-labelledby="github-heading" className="space-y-3 border-t border-violet-100 pt-6">
        <h2 id="github-heading" className="text-lg font-semibold text-slate-800">{copy.text009}</h2>
        <details className="rounded-xl border border-violet-100 bg-white p-4">
          <summary className="cursor-pointer font-medium text-violet-700">{copy.text010}</summary>
          <div className="mt-4 min-w-0">
            <Suspense fallback={<p className="text-sm text-slate-500">{copy.text011}</p>}>
              <ContributionSection />
            </Suspense>
          </div>
        </details>
        <details className="rounded-xl border border-violet-100 bg-white p-4">
          <summary className="cursor-pointer font-medium text-violet-700">{copy.text012}</summary>
          <div className="mt-4 min-w-0">
            <Suspense fallback={<p className="text-sm text-slate-500">{copy.text013}</p>}>
              <DashboardSection />
            </Suspense>
          </div>
        </details>
      </section>
    </div>
  );
}
