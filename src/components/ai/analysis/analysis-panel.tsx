"use client";
import copy from "@/data/copy/components-ai-analysis-analysis-panel.json";


import { useRef, useState } from "react";
import { getReport } from "@/lib/api/ai";
import type { Period, Report } from "@/types/ai";

export function AnalysisPanel() {
  const [report, setReport] = useState<Report>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);

  async function load(period: Period) {
    if (lock.current) return;
    lock.current = true;
    setPending(true);
    setError("");
    try {
      setReport(await getReport(period));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : copy.text001);
    } finally {
      lock.current = false;
      setPending(false);
    }
  }

  return (
    <section className="space-y-5 rounded-2xl border border-[#e8dcef] bg-white p-5">
      <h2 className="text-xl font-semibold">{copy.text002}</h2>
      <p className="text-sm text-slate-600">{copy.text003}</p>
      <div className="flex flex-wrap gap-2">
        {(["weekly", "monthly"] as const).map(period => (
          <button key={period} disabled={pending} onClick={() => load(period)}
            className="rounded-xl border border-violet-400 px-4 py-2 text-sm text-violet-700 disabled:opacity-50">
            {period === "weekly" ? copy.text004 : copy.text005}
          </button>
        ))}
      </div>
      {pending && <p role="status" className="text-sm text-violet-700">{copy.text006}</p>}
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      {report && <ReportView report={report} />}
    </section>
  );
}

function ReportView({ report }: { report: Report }) {
  const totals = report.projects.reduce((sum, project) => ({
    commits: sum.commits + project.commits,
    issues: sum.issues + project.closedIssues,
    pulls: sum.pulls + project.mergedPullRequests,
  }), { commits: 0, issues: 0, pulls: 0 });

  const format = (date: string) => new Date(date).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600">{format(report.from)} ～ {format(report.to)} {copy.text007}</p>
      <div className="grid grid-cols-3 gap-2">
        {([[copy.text008, totals.commits], [copy.text009, totals.issues], [copy.text010, totals.pulls]] as const).map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white p-3">
            <p className="text-xs text-slate-600">{label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-violet-100 p-4">
        <h3 className="mb-3 font-semibold">{copy.text011}</h3>
        <p className="whitespace-pre-wrap break-words text-sm leading-7">{report.analysis}</p>
      </div>
      <h3 className="font-semibold">{copy.text012}</h3>
      {report.projects.map(project => (
        <details key={project.name} className="rounded-xl border border-[#e8dcef] p-3">
          <summary className="cursor-pointer text-sm">{project.name} — {project.commits} {copy.text013} {project.closedIssues} {copy.text014} {project.mergedPullRequests} {copy.text015}</summary>
          <ul className="mt-3 space-y-2 text-xs text-slate-600">
            {project.samples.map((sample, index) => <li key={index} className="break-words">{sample}</li>)}
          </ul>
        </details>
      ))}
      <p className="text-xs text-slate-600">{copy.text016}</p>
    </div>
  );
}
