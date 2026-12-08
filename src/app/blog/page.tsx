
import copy from "@/data/copy/app-blog-page.json";
import type { Metadata } from "next";
import { PageHeading } from "@/components/ui/page-heading";
import { Panel } from "@/components/ui/panel";
export const metadata: Metadata = {title:copy.text001};
export default function Page(){return <><PageHeading title={copy.text001} description={copy.text002}/><Panel><p className="text-slate-600">{copy.text003}</p></Panel></>;}
