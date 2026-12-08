import projectsData from "@/data/projects.json";
import type { WorkProject } from "@/types/works";

/** 実装済みの機能と今後の計画を混同しないよう、個人開発データを管理する。 */
export type PersonalProject = WorkProject & {
  slug: string;
  thumbnail?: string;
  summary?: string;
  tags?: string[];
  systemFlow?: string[];
  systemDescription?: string;
};

export const projects: PersonalProject[] = projectsData;
