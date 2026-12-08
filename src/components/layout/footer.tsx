
import copy from "@/data/copy/components-layout-footer.json";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
export function Footer(){return <footer className="editorial-footer"><div className="editorial-footer-inner"><div><Link href="/" className="editorial-brand"><strong>{copy.text001}<span>{copy.text002}</span></strong><small>{site.tagline}</small></Link></div><nav aria-label={copy.text003}>{site.navigation.filter(n=>n.href!=="/contact").map(n=><Link href={n.href} key={n.href}>{n.label}</Link>)}</nav><div className="editorial-footer-contact"><Link href="/contact">{copy.text004} <ArrowUpRight size={18}/></Link><a href={site.github} target="_blank" rel="noopener noreferrer">{copy.text005} <ArrowUpRight size={14}/></a></div><small className="editorial-copyright">© {new Date().getFullYear()} {site.name}</small></div></footer>}
