
import copy from "@/data/copy/components-layout-header.json";
import Link from "next/link";
import { site } from "@/config/site";
import { AuthNavigation } from "@/components/auth/auth-navigation";
import { HeaderShell } from "@/components/layout/header-shell";
import { EditorialNav } from "@/components/layout/editorial-nav";
export function Header() {
  return <HeaderShell><div className="editorial-header"><Link href="/" className="editorial-brand" aria-label={`${site.name} ホーム`}><strong>{copy.text001}<span>{copy.text002}</span></strong><small>{copy.text003}</small></Link><EditorialNav auth={<AuthNavigation/>}/></div></HeaderShell>;
}
