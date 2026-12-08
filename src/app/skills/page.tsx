
import copy from "@/data/copy/app-skills-page.json";
import languagesData from "@/data/languages.json";
import toolsData from "@/data/tools.json";
import phasesData from "@/data/development-phases.json";
import engineeringData from "@/data/engineering.json";
import documentCategoriesData from "@/data/documents.json";
import careersData from "@/data/career.json";
import { PageHeading } from "@/components/ui/page-heading";
import type { Metadata } from "next";
export const metadata: Metadata = { title: copy.title, description: copy.metadataDescription };
const languages = languagesData;
const tools = toolsData;
const phases = phasesData;
const engineering = engineeringData;
const documentCategories = documentCategoriesData;



const careers = careersData;



function Heading({ja,en}:{ja:string;en:string}) {return <h2 className="border-b border-violet-100 pb-2 text-lg font-semibold">{ja} <span className="ml-2 text-xs font-normal tracking-wider text-violet-700">{en}</span></h2>}
function Tags({items}:{items:readonly string[]}) {return <div className="flex flex-wrap gap-x-2 gap-y-1.5">{items.map(item=><span key={item} className="rounded bg-violet-50 px-2 py-1 text-sm text-[#44344f]">{item}</span>)}</div>}
export default function Page(){return <div className="w-full min-w-0 space-y-7 pb-8 text-[#44344f]"><PageHeading title={copy.title} description={copy.description} /><section className="space-y-3"><Heading ja={copy.languagesHeading} en="LANGUAGES"/><Tags items={languages}/></section><section className="space-y-3"><Heading ja={copy.toolsHeading} en="FRAMEWORKS & TOOLS"/>{tools.map(([name,items])=><div key={String(name)} className="grid gap-2 border-b border-violet-100/60 py-2 sm:grid-cols-[12rem_1fr]"><h3 className="text-sm font-medium">{name}</h3><Tags items={items as string[]}/></div>)}</section><section className="space-y-3"><Heading ja={copy.phasesHeading} en="DEVELOPMENT"/><Tags items={phases}/></section><section className="space-y-3"><Heading ja={copy.engineeringHeading} en="ENGINEERING"/><Tags items={engineering}/></section><section className="space-y-3"><Heading ja={copy.documentsHeading} en="DOCUMENTS"/>{documentCategories.map(category=><div key={category.title} className="grid gap-2 py-1 sm:grid-cols-[12rem_1fr]"><h3 className="text-sm font-medium">{category.subtitle}</h3><Tags items={category.documents}/></div>)}</section><section className="space-y-4"><Heading ja={copy.careerHeading} en="CAREER"/>{careers.map(c=><article key={c.id} className="border-b border-violet-100 pb-4"><p className="text-xs text-violet-700">{c.period} / {c.duration}</p><h3 className="mt-1 font-semibold">{c.title}</h3><p className="text-xs text-slate-600">{c.role}</p><p className="mt-2 text-sm leading-6">{c.description}</p><div className="mt-2 flex flex-wrap gap-1.5">{c.technologies.map(t=><span key={t} className="rounded bg-violet-50 px-2 py-1 text-xs">{t}</span>)}</div><details className="mt-2 text-sm"><summary className="cursor-pointer text-violet-700">{copy.responsibilitiesLabel}</summary><p className="mt-2">{c.team} / {c.phases.join(copy.phaseSeparator)}</p><ul className="mt-2 list-disc space-y-1 pl-5">{c.responsibilities.map(r=><li key={r}>{r}</li>)}</ul><p className="mt-2">{c.achievement}</p></details></article>)}</section></div>}
