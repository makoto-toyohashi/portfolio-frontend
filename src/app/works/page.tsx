
import copy from "@/data/copy/app-works-page.json";
import { PageHeading } from "@/components/ui/page-heading";
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: copy.text001 };
export default function Page() {
  return <>
    <PageHeading title={copy.text001} description={copy.text002} />
    <section className="py-8 text-sm text-slate-600">
      <p>{copy.text003}</p>
      <Link href="/projects" className="mt-4 inline-block text-violet-700 underline">{copy.text004}</Link>
    </section>
  </>;
}
