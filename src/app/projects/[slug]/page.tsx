
import copy from "@/data/copy/app-projects-slug-page.json";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/config/projects";
import { ProjectDetail } from "@/components/works/project-section";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return { title: copy.text001 };
  return { title: project.title, description: project.summary ?? project.description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <div className="space-y-4">
    <Link href="/projects" className="inline-block text-sm font-medium text-violet-700 hover:underline">{copy.text002}</Link>
    <ProjectDetail project={project} />
    <Link href="/projects" className="inline-block text-sm font-medium text-violet-700 hover:underline">{copy.text003}</Link>
  </div>;
}
