"use client";
import copy from "@/data/copy/app-error.json";

import { PageHeading } from "@/components/ui/page-heading";

export default function ErrorPage({reset}:{error:Error & {digest?:string};reset:()=>void}){return <div role="alert"><PageHeading title={copy.text001} description={copy.text002} /><button onClick={reset} className="mt-5 rounded-lg bg-violet-600 px-4 py-2 text-white">{copy.text003}</button></div>;}
