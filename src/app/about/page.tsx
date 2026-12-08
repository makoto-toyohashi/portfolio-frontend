
import copy from "@/data/copy/app-about-page.json";
import personalData from "@/data/about.json";
import { PageHeading } from "@/components/ui/page-heading";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: copy.text001,
  description: copy.text002,
};

// 以下は表示確認用の仮データです。公開前に実際の内容へ変更してください。
const personal = personalData;

function Tags({ items }: { items: string[] }) {
  return <div className="flex flex-wrap gap-2">{items.map(item => <span key={item} className="rounded bg-violet-50 px-2 py-1 text-sm">{item}</span>)}</div>;
}

export default function Page() {
  return (
    <div className="w-full min-w-0 space-y-7 pb-8 text-[#44344f]">
      <PageHeading title={copy.text001} description={copy.text003} /><p className="text-xs text-violet-700">{copy.text004}</p>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">{personal.name}</h2>
        {personal.introduction && <p className="whitespace-pre-line text-sm leading-7">{personal.introduction}</p>}
      </section>
      {[{ title: copy.text005, items: personal.hobbies }, { title: copy.text006, items: personal.likes }, { title: copy.text007, items: personal.dislikes }, { title: copy.text008, items: personal.software }].filter(group => group.items.length > 0).map(group => (
        <section key={group.title} className="space-y-3">
          <h2 className="border-b border-violet-100 pb-2 text-lg font-semibold">{group.title}</h2>
          <Tags items={group.items}/>
        </section>
      ))}
      {personal.dailyLife && <section className="space-y-3"><h2 className="border-b border-violet-100 pb-2 text-lg font-semibold">{copy.text009}</h2><p className="whitespace-pre-line text-sm leading-7">{personal.dailyLife}</p></section>}
      {personal.desk.length > 0 && <section className="space-y-3"><h2 className="border-b border-violet-100 pb-2 text-lg font-semibold">{copy.text010}</h2><dl>{personal.desk.map(item => <div key={item.name} className="grid gap-1 border-b border-violet-100 py-2 text-sm sm:grid-cols-[12rem_1fr]"><dt className="font-medium">{item.name}</dt><dd>{item.value}</dd></div>)}</dl></section>}
      <section className="space-y-3">
        <h2 className="border-b border-violet-100 pb-2 text-lg font-semibold">{copy.text011}</h2>
        <p className="text-sm">{copy.text012}</p>
        <Link href="/skills" className="inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:underline">{copy.text013} <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}
