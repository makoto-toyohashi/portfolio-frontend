
import copy from "@/data/copy/app-not-found.json";
import { PageHeading } from "@/components/ui/page-heading";
import Link from "next/link";
export default function NotFound(){return <div><PageHeading title={copy.text001} description={copy.text002} /><div className="mb-5" /><Link href="/" className="text-violet-700">{copy.text003}</Link></div>;}
