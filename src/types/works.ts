/** 制作実績の表示用データ。UIと実績情報を分離する。 */
export type WorkProject = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  facts: { label: string; value: string }[];
  technologies: { title: string; items: { name: string; detail: string }[] }[];
  features: { title: string; description: string }[];
  decisions: { title: string; description: string }[];
  links: { label: string; href: string }[];
};
