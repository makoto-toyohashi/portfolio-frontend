
import copy from "@/data/copy/app-page.json";
import descriptionsData from "@/data/home-navigation.json";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { site } from "@/config/site";
import styles from "./home.module.css";

const descriptions: Record<string, string> = descriptionsData;

export default function Home() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.ornament} aria-hidden="true"><span>✦</span></div>
        <p className={styles.role}>{copy.role}</p>
        <h1 id="home-title">{copy.name}<span>.</span></h1>
        <p className={styles.intro}>{copy.introLine1}<br />{copy.introLine2}</p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/about">{copy.aboutButton} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link className={styles.secondary} href="/projects">{copy.projectsButton} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className={styles.wave} aria-hidden="true" />
      </section>
      <nav className={styles.directory} aria-label={copy.navigationLabel}>
        {site.navigation.filter(item => item.href !== "/").map(item => (
          <Link className={styles.entry} key={item.href} href={item.href}>
            <div><h2>{item.label}</h2><p>{descriptions[item.href]}</p></div>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div className={styles.external}><a href={site.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /> {copy.githubLabel} <ArrowUpRight size={14} aria-hidden="true" /></a></div>
    </div>
  );
}
