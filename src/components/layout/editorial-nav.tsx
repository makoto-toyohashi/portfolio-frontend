"use client";
import copy from "@/data/copy/components-layout-editorial-nav.json";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { site } from "@/config/site";
export function EditorialNav({auth}:{auth:ReactNode}) {
 const [open,setOpen]=useState(false); const path=usePathname();
 return <><button type="button" className="editorial-menu" aria-expanded={open} aria-controls="editorial-nav" onClick={()=>setOpen(v=>!v)}>{open?"CLOSE ×":"MENU +"}</button><nav id="editorial-nav" aria-label={copy.text001} className={`editorial-nav ${open?"is-open":""}`}>{site.navigation.filter(n=>n.href!=="/").map(n=><Link key={n.href} href={n.href} aria-current={path===n.href?"page":undefined} onClick={()=>setOpen(false)}>{n.label}</Link>)}<div className="editorial-auth" onClick={()=>setOpen(false)}>{auth}</div></nav></>;
}
